import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { securityDb, target } from "./helpers/security-db";

describe.skipIf(!target)("document retention", () => {
  const { db, act } = securityDb();
  const member = randomUUID();
  const moderator = randomUUID();
  beforeAll(async () => {
    await db.connect();
    for (const id of [member, moderator])
      await db.query("insert into auth.users(id,email) values($1,$2)", [id, id + "@example.test"]);
    await db.query("update profiles set role='moderator', verified=true where id=$1", [moderator]);
  });
  afterAll(async () => { await db.end(); });

  it("uses a server deadline, expires only overdue evidence, and queues a single cleanup and notice", async () => {
    const path = (await act(member, "select public.reserve_verification_upload('pdf') as path")).rows[0].path;
    await act(member, "insert into storage.objects(bucket_id,name) values('verification-evidence',$1)", [path]);
    const row = (await act(member, `
      insert into public.verifications(user_id,method,evidence_path,created_at)
      values($1,'id',$2,'2099-01-01') returning id, created_at <= clock_timestamp() as stamped
    `, [member,path])).rows[0];
    expect(row.stamped).toBe(true);
    const lookup = async (actor: string) =>
      (await act(actor, "select public.verification_evidence_for_review($1) as path", [row.id])).rows[0].path;
    expect(await lookup(moderator)).toBe(path);
    expect(await lookup(member)).toBeNull();
    expect((await act(moderator, "select name from storage.objects where name=$1", [path])).rows).toEqual([]);
    await expect(act(member, "select public.expire_verification_documents()")).rejects.toThrow(/permission denied/);
    const expire = () => act(null, "select public.expire_verification_documents()", [], "service_role");
    await expire();
    const status = async () => (await db.query("select status from verifications where id=$1", [row.id])).rows[0].status;
    expect(await status()).toBe("pending");
    await db.query("update verifications set created_at=now()-interval '15 days' where id=$1", [row.id]);
    expect(await lookup(moderator)).toBeNull();
    await expect(db.query("update verifications set review_state='finalizing' where id=$1", [row.id])).rejects.toThrow(/period has ended/);
    await expire();
    await expire();
    expect(await status()).toBe("expired");
    expect((await db.query("select path from steppe_security_private.evidence_cleanup where path=$1", [path])).rowCount).toBe(1);
    expect((await db.query("select id from member_notices where verification_id=$1 and recipient_id=$2 and kind='verification_decided'", [row.id, member])).rowCount).toBe(1);
    expect((await db.query("select verified from profiles where id=$1", [member])).rows[0].verified).toBe(false);
    // A queued Storage deletion does not block a postcard application.
    await act(member, "insert into verifications(user_id,method) values($1,'postcard_code')", [member]);
  });

  it("closes uploads at the Storage policy while postcard requests remain available", async () => {
    const applicant = randomUUID();
    await db.query("begin");
    try {
      await db.query("insert into auth.users(id,email) values($1,$2)", [applicant, applicant + "@example.test"]);
      await db.query("update steppe_security_private.document_intake set enabled=false");
      await db.query("select set_config('request.jwt.claims',$1,true)", [JSON.stringify({sub:applicant,role:"authenticated"})]);
      await db.query("set local role authenticated");
      expect((await db.query("select public.verification_documents_enabled() as open")).rows[0].open).toBe(false);
      const path = (await db.query("select public.reserve_verification_upload('pdf') as path")).rows[0].path;
      await db.query("savepoint closed_upload");
      await expect(db.query("insert into storage.objects(bucket_id,name) values('verification-evidence',$1)", [path])).rejects.toThrow(/row-level security/);
      await db.query("rollback to savepoint closed_upload");
      await db.query("insert into verifications(user_id,method) values($1,'postcard_code')", [applicant]);
    } finally {
      await db.query("rollback");
    }
  });
});
