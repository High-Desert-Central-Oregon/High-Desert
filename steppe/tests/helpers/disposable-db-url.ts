/** Fail before opening a socket. A reachable database is not permission to test it. */
export function disposableDbUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const url = new URL(value);
  if (
    !["postgres:", "postgresql:"].includes(url.protocol) ||
    !["127.0.0.1", "localhost", "[::1]"].includes(url.hostname) ||
    url.pathname !== "/steppe_pipelines_test" ||
    url.search !== "" || url.hash !== ""
  ) throw new Error("Explicit disposable loopback steppe_pipelines_test database required");
  return value;
}

export function localTestApiUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== "http:" ||
      !["127.0.0.1", "localhost", "[::1]"].includes(url.hostname) ||
      !url.port || url.pathname !== "/" || url.search || url.hash ||
      url.username || url.password)
    throw new Error("Explicit loopback HTTP test API required");
  return value;
}
