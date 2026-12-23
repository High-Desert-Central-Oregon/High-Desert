import { createClient } from "@supabase/supabase-js";

/**
 * Service-role ("secret key") Supabase client that BYPASSES Row-Level Security.
 *
 * Use ONLY inside a server action that has itself already verified the caller's
 * authority, and ONLY for an operation RLS cannot express — or, in the last two
 * cases below, for a caller who has no session for RLS to act on at all. In this
 * build that is these operations:
 *   1. deleting a member's verification-evidence object from storage when a
 *      moderator decides — the DB drops the pointer, this client drops the file,
 *      together completing "verify, then forget" (CLAUDE.md invariant 1). There
 *      is deliberately no member/moderator DELETE policy on the bucket.
 *   2. on account deletion, scrubbing the guarded profile trust fields and
 *      anonymising + banning the auth identity — the parts the member's own
 *      session and the self-edit guard can't reach. We never hard-delete the
 *      auth user (that would cascade the profile and the preserved votes).
 *   3. serving calendar subscription feeds (app/cal/[token]/route.ts) — the one
 *      read RLS cannot express because the poller has no auth context at all;
 *      the bearer token is the credential, and authorization lives in the
 *      service_role-only calendar_feed_payload() RPC (migration 0020), which
 *      re-derives the owner's standing on every serve.
 *   4. reading the invite allowlist in `requestSignInLink` — the roster is
 *      moderator-only and the person signing in is not yet anyone, so the check
 *      has to run above RLS. It fails CLOSED: a misconfigured client treats the
 *      address as not invited.
 *   5. redeeming an invite token (lib/invite.ts → app/api/invite/redeem) — the
 *      redeemer is anonymous by definition, so there is no session to authorise
 *      the allowlist write as. `redeem_invite()` is granted to service_role alone
 *      (migration 0027) precisely so this route is the only door and its rate
 *      limit binds. MINTING is deliberately NOT here: a moderator has a session,
 *      so minting runs under RLS through the ordinary client.
 *
 *   6. anonymous bug-report intake and its minimal notification/retention worker
 *      (migration 0035). Operator reads and updates still run as the session
 *      through RLS; intake validates and binds identity before service-role writes.
 *
 *   7. individual-invitation sign-in eligibility and the leased service-email
 *      worker (0036), plus confirming storage deletion against a previously
 *      authorized human decision token (0037). Owner invitation creation and
 *      review decisions themselves use authenticated RPCs, never this client.
 *
 *   8. finishing an administrator-confirmed account removal (0038): purge
 *      evidence, SOFT-delete the Auth identity and acknowledge the durable job.
 *      Authorization and target selection use the caller's session first.
 *
 *   9. issuing a 60-second review link for the path authorized by the moderator's
 *      verification_evidence_for_review() call (0054). The Storage SELECT policy
 *      prevents members and moderators from choosing a longer token lifetime.
 *
 * Never import this into client code, and never expose the secret key
 * (`SUPABASE_SERVICE_ROLE_KEY` is server-only — not `NEXT_PUBLIC_*`).
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !secretKey) {
    throw new Error(
      "Admin client requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    );
  }
  return createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
