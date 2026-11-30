import { join, resolve } from "node:path";
import { getAgentDir } from "@earendil-works/pi-coding-agent";

/**
 * Mirrors pi's own `getDefaultSessionDirPath()` so fixtures can be placed where
 * `SessionManager` will look for them. Kept in sync with
 * `@earendil-works/pi-coding-agent` dist/core/session-manager.js — both the leading
 * POSIX `/` and the Windows `\` are stripped, and `/`, `\`, `:` all become `-`.
 */
export function sessionDirFor(cwd: string): string {
  const safePath = `--${resolve(cwd)
    .replace(/^[/\\]/, "")
    .replace(/[/\\:]/g, "-")}--`;
  return join(getAgentDir(), "sessions", safePath);
}
