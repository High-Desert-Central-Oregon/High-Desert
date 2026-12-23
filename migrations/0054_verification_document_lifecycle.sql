-- Submitted documents have at most 14 days of review access. The existing
-- Storage API worker handles physical deletion, including failures and retries.
begin;
alter type public.verification_status add value if not exists 'expired';

create table steppe_security_private.document_intake (
  singleton boolean primary key default true check (singleton),
  enabled boolean not null default false
);
insert into steppe_security_private.document_intake default values;
revoke all on steppe_security_private.document_intake from public, anon, authenticated, service_role;

create function public.verification_documents_enabled() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from steppe_security_private.document_intake where enabled);
$$;
revoke all on function public.verification_documents_enabled() from public, anon, authenticated, service_role;
grant execute on function public.verification_documents_enabled() to authenticated;

-- Applies even to pre-existing reservations and already logged-in clients.
create policy "document intake enabled" on storage.objects as restrictive
  for insert to authenticated with check (
    bucket_id <> 'verification-evidence' or public.verification_documents_enabled()
  );
create policy "document submissions enabled" on public.verifications as restrictive
  for insert to authenticated with check (
    method = 'postcard_code' or public.verification_documents_enabled()
  );

-- Clients with INSERT grants must not be able to set their own retention clock.
create function steppe_security_private.stamp_verification_submission() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.created_at := statement_timestamp();
  return new;
end;
$$;
revoke all on function steppe_security_private.stamp_verification_submission() from public, anon, authenticated, service_role;
create trigger stamp_verification_submission before insert on public.verifications
  for each row execute function steppe_security_private.stamp_verification_submission();

-- Cap a legacy caller-supplied future timestamp using the object's creation time.
update public.verifications v
set created_at = least(v.created_at, o.created_at, now())
from storage.objects o
where v.status = 'pending' and o.bucket_id = 'verification-evidence'
  and o.name = v.evidence_path and v.created_at > now();
update public.verifications set created_at = now()
where status = 'pending' and evidence_path is not null and created_at > now();

create index verifications_pending_documents_by_age on public.verifications(created_at)
  where status = 'pending' and evidence_path is not null;
-- Storage SELECT also authorizes callers to choose their own signed-URL lifetime.
-- Check the caller and case in Postgres; the server sets the link lifetime.
drop policy "evidence read (moderators)" on storage.objects;
create policy "verification evidence requires server signing" on storage.objects as restrictive
  for select to authenticated using (bucket_id <> 'verification-evidence');

create function public.verification_evidence_for_review(p_id uuid) returns text
language sql stable security invoker set search_path = '' as $$
  select v.evidence_path from public.verifications v
  where v.id = p_id and public.is_moderator() and public.is_active_account()
    and v.status = 'pending' and v.created_at > now() - interval '14 days';
$$;
revoke all on function public.verification_evidence_for_review(uuid) from public, anon, authenticated, service_role;
grant execute on function public.verification_evidence_for_review(uuid) to authenticated;

create function public.expire_verification_documents() returns integer
language plpgsql security definer set search_path = '' as $$
declare
  item record;
  total integer := 0;
  revision integer;
begin
  -- Overlapping cron runs must see each other's released legacy references
  -- before deciding which transaction queues the last copy of a shared path.
  perform pg_advisory_xact_lock(hashtextextended('public.expire_verification_documents()', 0));
  for item in
    select id, user_id, evidence_path from public.verifications
    where status = 'pending' and evidence_path is not null
      and created_at <= now() - interval '14 days'
    order by created_at, id limit 100 for update skip locked
  loop
    update public.verifications
      set status = 'expired', review_state = 'complete', review_updated_at = now(),
          evidence_path = null, review_question = '', member_reply = '',
          decision_token = null, decision_approve = null, decision_by = null,
          decision_message = '', review_revision = review_revision + 1
      where id = item.id returning review_revision into revision;
    -- Legacy data can contain duplicate references. Only the last released
    -- reference schedules deletion, in the same transaction as expiry.
    insert into steppe_security_private.evidence_cleanup(path)
    select item.evidence_path where not exists (
      select 1 from public.verifications where evidence_path = item.evidence_path
    ) on conflict (path) do nothing;
    -- Existing delivery sends a neutral status-update link in the member's language.
    perform public.queue_verification_notice(item.id, 'verification_decided', item.user_id, revision);
    total := total + 1;
  end loop;
  return total;
end;
$$;
revoke all on function public.expire_verification_documents() from public, anon, authenticated, service_role;
grant execute on function public.expire_verification_documents() to service_role;

-- Enforce the deadline even if a human opens an old tab before cron runs.
create function steppe_security_private.guard_expired_review() returns trigger
language plpgsql set search_path = '' as $$
begin
  if old.status = 'pending' and old.evidence_path is not null
     and old.created_at <= statement_timestamp() - interval '14 days'
     and new.status::text <> 'expired' then
    raise exception 'document review period has ended';
  end if;
  return new;
end;
$$;
revoke all on function steppe_security_private.guard_expired_review() from public, anon, authenticated, service_role;
create trigger guard_expired_review before update of status,review_state on public.verifications
  for each row execute function steppe_security_private.guard_expired_review();
notify pgrst,'reload schema';
commit;
