import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Load local application configuration for unit tests. Integration suites require
// separate explicit test URLs; application NEXT_PUBLIC_* credentials do not opt
// into the anonymous API tests. In CI this file normally does not exist.
// Values are loaded into process.env only —
// never logged. process.loadEnvFile is a Node built-in (>= 20.12).
const envPath = fileURLToPath(new URL("../.env.local", import.meta.url));
if (existsSync(envPath)) {
  try {
    process.loadEnvFile(envPath);
  } catch {
    // A malformed or unreadable .env.local just means the RLS suite skips.
  }
}
