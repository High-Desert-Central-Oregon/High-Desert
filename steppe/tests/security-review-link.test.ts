import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  isModerator: vi.fn(),
  rpc: vi.fn(),
  from: vi.fn(),
  sign: vi.fn(),
}));
vi.mock("@/lib/auth", () => ({ isModerator: mocks.isModerator }));
vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({ rpc: mocks.rpc }),
}));
vi.mock("@/lib/supabase/admin", () => ({
  createAdminClient: () => ({ storage: { from: mocks.from } }),
}));

import { createEvidenceSignedUrl } from "@/app/protected/review/actions";

describe("review document links", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.isModerator.mockResolvedValue(true);
    mocks.from.mockReturnValue({ createSignedUrl: mocks.sign });
  });

  it("signs only the database-authorized object with a 60-second lifetime", async () => {
    mocks.rpc.mockResolvedValue({ data: "applicant/example.pdf", error: null });
    mocks.sign.mockResolvedValue({ data: { signedUrl: "test-link" }, error: null });
    expect(await createEvidenceSignedUrl("case-id")).toEqual({ url: "test-link" });
    expect(mocks.rpc).toHaveBeenCalledWith("verification_evidence_for_review", { p_id: "case-id" });
    expect(mocks.from).toHaveBeenCalledWith("verification-evidence");
    expect(mocks.sign).toHaveBeenCalledWith("applicant/example.pdf", 60);
  });

  it.each([
    { data: null, error: null },
    { data: null, error: { message: "lookup failed" } },
  ])("keeps the signer idle when the database cannot authorize the case", async (lookup) => {
    mocks.rpc.mockResolvedValue(lookup);
    expect(await createEvidenceSignedUrl("case-id")).toEqual({ error: "no-evidence" });
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("requires a moderator session", async () => {
    mocks.isModerator.mockResolvedValue(false);
    expect(await createEvidenceSignedUrl("case-id")).toEqual({ error: "forbidden" });
    expect(mocks.rpc).not.toHaveBeenCalled();
    expect(mocks.from).not.toHaveBeenCalled();
  });
});
