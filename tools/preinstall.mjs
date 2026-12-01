// Runs before `pnpm install`. Plain Node, so it works on Windows, macOS and Linux.
import { rmSync } from "node:fs";

for (const f of ["package-lock.json", "yarn.lock"]) {
  try { rmSync(f, { force: true }); } catch { /* ignore */ }
}

const agent = process.env.npm_config_user_agent || "";
if (!agent.startsWith("pnpm/")) {
  console.error(
    "\nThis project uses pnpm, not npm or yarn.\n" +
    "Install it once with:  npm install -g pnpm\n" +
    "then run:              pnpm install\n",
  );
  process.exit(1);
}
