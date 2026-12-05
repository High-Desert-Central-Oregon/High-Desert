# Residency document retention

The December change gives reviewers 14 days from submission. A reply or an information request does not extend that period. Expiry ends the review without making a residency decision. Postcard applications have no uploaded file and remain open. Postgres checks the moderator role and the review deadline before the Steppe server issues a 60-second Storage link. Signed links issued before this migration follow their original expiration or stop serving the object once Storage deletes it.

The hourly maintenance job expires up to 100 cases per run. It releases each case, queues the file for deletion and queues the member's status notice in the same transaction. The existing Storage worker deletes up to 25 objects per run and retries failures. The member sees the expiry and can request a postcard immediately. A replacement document upload may have to wait for cleanup. Provider recovery copies have their own retention periods.

## Release

1. Release the framework patch independently and confirm the production alias was built with patched Next.js. Deploy the document UI and migration together. Use the existing owner migration process after migrations 0046–0053. The new UI offers a postcard when the database cannot confirm document intake is open.
2. Before applying 0054, use the read-only aggregate below in the confirmed Steppe database. Existing overdue document cases are included in the next scheduled expiry. The migration itself starts document intake closed. Preserve any existing operational hold on collecting IDs.
3. Exercise the migration in a disposable database with the security-remediation fixture. In staging, use a synthetic file to verify successful and failed deletion, retry, expiry notices, and resubmission. Confirm the scheduled maintenance job is running and alerts on failed deletes.
4. Record the negotiated group on both the member browser and the deployed server connection to the actual Storage hostname. From a private one-time check on the deployed runtime, request the project's public Cloudflare trace and record only the TLS version and key exchange. Never record the full response, document path, signed URL, keys or member data.
5. When the release owner has verified the collection gates and chosen to open document intake, set the singleton's enabled value to true as the database owner. A false value keeps postcards available and blocks new member document submissions and Storage uploads. Closing intake does not interrupt cleanup.

Before applying the migration, count cases due for expiry without accessing identities, paths or document contents.

```sql
select count(*) as pending_document_cases,
       count(*) filter (where created_at <= now() - interval '14 days') as overdue_cases,
       min(created_at) as oldest_pending_submission
from public.verifications
where status = 'pending' and evidence_path is not null;
```

After deployment, check the oldest pending age and the cleanup queue alongside the hourly maintenance result. Investigate recurring failures and a growing backlog.

```sql
select count(*) as queued_deletions,
       count(*) filter (where attempts > 1) as retried_deletions,
       min(retry_at) as earliest_retry
from steppe_security_private.evidence_cleanup;
```
