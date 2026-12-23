import { describe, expect, it } from "vitest";
import { disposableDbUrl, localTestApiUrl } from "./helpers/disposable-db-url";

describe("database test destination contract", () => {
  it("does not silently opt into an existing local database", () => {
    expect(disposableDbUrl(undefined)).toBeUndefined();
    expect(disposableDbUrl("")).toBeUndefined();
  });
  it("requires a separately opted-in loopback API", () => {
    expect(localTestApiUrl(undefined)).toBeUndefined();
    for (const host of ["127.0.0.1", "localhost", "[::1]"])
      expect(localTestApiUrl(`http://${host}:55440`)).toBe(`http://${host}:55440`);
    for (const value of [
      "https://project.supabase.co", "http://localhost.evil.test:55440",
      "http://localhost:55440@evil.test", "http://localhost",
      "http://localhost:55440?host=evil.test", "http://localhost:55440/production",
    ]) expect(() => localTestApiUrl(value)).toThrow();
  });
  for (const host of ["localhost", "127.0.0.1", "[::1]"]) {
    it(`accepts explicit disposable database on ${host}`, () => {
      const value = `postgresql://tester@${host}:55439/steppe_pipelines_test`;
      expect(disposableDbUrl(value)).toBe(value);
    });
  }
  it.each([
    "postgresql://db.example.test/steppe_pipelines_test",
    "postgresql://localhost.evil.test/steppe_pipelines_test",
    "postgresql://localhost@db.example.test/steppe_pipelines_test",
    "postgresql://127.0.0.1/postgres",
    "postgresql://127.0.0.1/production",
    "postgresql://127.0.0.1/steppe_pipelines_test?host=db.example.test",
    "postgresql://127.0.0.1/steppe_pipelines_test?host=/tmp",
    "https://127.0.0.1/steppe_pipelines_test",
    "postgresql://127.0.0.1/steppe_pipelines_test#other",
    "not a URL",
  ])("rejects unsafe destination %s without connecting", (value) => {
    expect(() => disposableDbUrl(value)).toThrow();
  });
});
