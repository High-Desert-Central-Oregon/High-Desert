# Security verification contracts

These checks exercise the existing TypeScript/PostgreSQL implementation. They are
bounded regression evidence, not a formal proof or a production acceptance test.

## Contracts

- Trust comes from the current active profile and database policies, not client
  metadata. Anonymous callers and unrelated members cannot cross private group,
  RSVP, messaging, evidence, or governance boundaries.
- Service-role calls are privileged: their application entry points must check
  authority and bind resource identifiers before delegating. A mocked service
  client alone does not establish live RLS behavior.
- A cleanup acknowledgement can finish only its current lease, after the object
  is absent. Old acknowledgements cannot change a later retry. Failure preserves
  work; repeated successful completion is harmless. The lease regression tests
  cover both success and failure reports before and after simulated deletion.
- Ballot identity and weight remain server-controlled, open ballots remain
  revisable, closed ballots remain immutable, and results remain embargoed.
  Existing own-ballot export is a separate authorized path, not public disclosure.
- Test reachability is not authorization. Database integration requires an
  explicitly named disposable loopback database. The anonymous HTTP smoke suite
  requires separate test credentials and must not use application environment
  credentials: a broken denial test could write data.

## Local execution

Use a fresh PostgreSQL cluster bound only to loopback; do not reuse another
project's database. Create `steppe_pipelines_test`, then, from `steppe/`:

```sh
export MEMBER_PIPELINE_TEST_DB_URL=postgresql://127.0.0.1:55439/steppe_pipelines_test
export SUPABASE_DB_URL="$MEMBER_PIPELINE_TEST_DB_URL"
node tests/fixtures/security-remediation-database.mjs
npm test -- --no-file-parallelism
```

The fixture refuses an existing profiles table. It uses synthetic Auth/Storage
tables and reproduces hosted grants; it is not a full Supabase installation.
Additional opt-ins are `CONTACT_STEPPE_TEST_DB_URL`,
`GROUP_MESSAGING_TEST_DB_URL`, and `POST_MESSAGING_TEST_DB_URL`, each pointing to
that same disposable database. Bug-report tests require a separately initialized
`steppe_bug_reports_test` via `BUG_REPORT_TEST_DB_URL`.

For the existing real PostgREST messaging test, configure a local PostgREST server
on `http://127.0.0.1:55440`, its synthetic signing key documented in
`tests/security-message-postgrest.test.ts`, and a non-inheriting authenticator
with only the fixture roles; set `SECURITY_POSTGREST_URL` to that address.
Never use production signing keys. For the separate anonymous Supabase HTTP
suite, set `RLS_TEST_SUPABASE_URL` and `RLS_TEST_PUBLISHABLE_KEY` for an authorized
disposable local Supabase stack. Application `NEXT_PUBLIC_*` variables do not
enable that suite.

Inspect skipped tests explicitly. Default tests intentionally skip integrations
without their opt-ins. An absent integration environment is not a passing test.
Shutdown only the cluster/containers created for this run, preserving logs.

## Limits

Storage deletion stubs test sequencing and database state, not provider bytes.
Fault injection covers returned/thrown Storage failures, pending work, and stale
leases; it does not exhaust all schedules or distributed failures. A loopback
address can still be forwarded elsewhere: the operator must own its listener.
Browser disk caches, deployed headers, log-provider configuration, actual Auth
revocation, scheduled jobs, backups, restore custody, and off-device recovery
require their own independently authorized acceptance checks.
