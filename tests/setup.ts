import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll } from "vitest";

// Pi persists sessions/settings under getAgentDir() (~/.pi/agent by default) and
// that location is not injectable through the SessionManager API. Redirect it to a
// throwaway directory so the suite never writes into the developer's real agent dir
// and still runs where HOME is read-only.
const agentDir = mkdtempSync(join(tmpdir(), "pi-feishu-agent-"));
process.env.PI_CODING_AGENT_DIR = agentDir;

function cleanup(): void {
  rmSync(agentDir, { recursive: true, force: true });
}

afterAll(cleanup);
// afterAll is skipped when a worker is torn down abruptly; the exit hook keeps the
// temp dirs from piling up in that case.
process.on("exit", cleanup);
