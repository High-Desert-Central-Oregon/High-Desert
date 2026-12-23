import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { securityDb, target } from "./helpers/security-db";

// Contract: only the current lease may acknowledge a deletion; success is
// authoritative only after Storage has removed the object. All data is synthetic.
describe.skipIf(!target)("orphan cleanup lease state transitions", () => {
  const { db, act } = securityDb();
  beforeAll(() => db.connect());
  afterAll(() => db.end());

  it.each([false, true])(
    "ignores stale acknowledgements (reported success=%s) after a lease changes",
    async (success) => {
      const uid = randomUUID();
      await db.query("insert into auth.users(id,email) values($1,$2)", [
        uid, `${uid}@example.test`,
      ]);
      const path = `${uid}/${randomUUID()}.pdf`;
      await db.query(
        "insert into storage.objects(bucket_id,name,created_at) values('verification-evidence',$1,now()-interval '2 days')",
        [path],
      );
      const claim = async () => (
        await act(null, "select * from public.claim_orphan_evidence_cleanup()", [], "service_role")
      ).rows.find((r) => r.path === path);
      const finish = (lease: string, ok: boolean) => act(
        null, "select public.finish_orphan_evidence_cleanup($1,$2,$3)",
        [path, lease, ok], "service_role",
      );
      const first = await claim();
      expect(first).toBeTruthy();
      expect(await claim()).toBeUndefined(); // Lease prevents concurrent duplicate work.
      await db.query(
        "update steppe_security_private.evidence_cleanup set retry_at=now()-interval '1 second' where path=$1",
        [path],
      ); // Advance the disposable fixture, never production clocks.
      const second = await claim();
      expect(second.claim).not.toBe(first.claim);
      const state = async () => (await db.query(
        "select claim,attempts,retry_at from steppe_security_private.evidence_cleanup where path=$1", [path],
      )).rows;
      const leased = await state();
      await finish(first.claim, success);
      expect(await state()).toEqual(leased);
      // Even the correct lease cannot erase work while bytes still exist.
      await finish(second.claim, true);
      expect((await state())[0].claim).toBeNull();
      expect((await state())[0].attempts).toBe(2);
      await db.query(
        "update steppe_security_private.evidence_cleanup set retry_at=now()-interval '1 second' where path=$1", [path],
      );
      const third = await claim();
      await db.query("delete from storage.objects where name=$1", [path]); // Storage API stub only.
      const beforeStale = await state();
      await finish(second.claim, true);
      expect(await state()).toEqual(beforeStale);
      await finish(third.claim, true);
      expect(await state()).toEqual([]);
      await finish(third.claim, true); // Retry after success is idempotent.
      expect(await state()).toEqual([]);
    },
  );

  it.each(["anon", "authenticated"])("denies %s direct cleanup control", async (role) => {
    for (const sql of [
      "select * from public.claim_orphan_evidence_cleanup()",
      "select public.finish_orphan_evidence_cleanup('synthetic.pdf',gen_random_uuid(),true)",
      "select public.orphan_evidence_cleanup_pending()",
    ]) await expect(act(null, sql, [], role)).rejects.toThrow(/permission denied/);
  });
});
