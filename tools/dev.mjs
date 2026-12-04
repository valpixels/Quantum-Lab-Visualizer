// One command to run the whole app: `pnpm dev`
// Starts the API/WebSocket server and the web app, on Windows, macOS or Linux.
import { spawn, spawnSync } from "node:child_process";
import { networkInterfaces } from "node:os";

const isWin = process.platform === "win32";
const API_PORT = process.env.API_PORT || "8080";
const WEB_PORT = process.env.WEB_PORT || "5173";
const PIN = process.env.TEACHER_PIN || "1234";

const procs = [];
function start(label, args, env) {
  const opts = { env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"] };
  // On Windows pnpm is pnpm.cmd, which needs a shell. The arguments are fixed strings from this file.
  const p = isWin ? spawn(`pnpm ${args.join(" ")}`, { ...opts, shell: true }) : spawn("pnpm", args, opts);
  const pipe = (stream, out) => {
    let buf = "";
    stream.on("data", (d) => {
      buf += d.toString();
      const lines = buf.split(/\r?\n/);
      buf = lines.pop() ?? "";
      for (const line of lines) if (line.trim()) out.write(`[${label}] ${line}\n`);
    });
  };
  pipe(p.stdout, process.stdout);
  pipe(p.stderr, process.stderr);
  p.on("exit", (code) => {
    if (!stopping) {
      console.error(`\n[${label}] stopped unexpectedly (exit code ${code}). Stopping everything.`);
      stop(1);
    }
  });
  procs.push(p);
}

let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const p of procs) {
    try {
      if (isWin) spawnSync("taskkill", ["/pid", String(p.pid), "/T", "/F"], { stdio: "ignore" });
      else p.kill("SIGTERM");
    } catch { /* already gone */ }
  }
  process.exit(code);
}
process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));

function lanAddresses() {
  const out = [];
  for (const list of Object.values(networkInterfaces())) {
    for (const i of list ?? []) if (i.family === "IPv4" && !i.internal) out.push(i.address);
  }
  return out;
}

async function portIsFree(port) {
  const { createServer } = await import("node:net");
  return new Promise((resolve) => {
    const srv = createServer();
    srv.once("error", () => resolve(false));
    srv.once("listening", () => srv.close(() => resolve(true)));
    srv.listen(Number(port));
  });
}

for (const [name, port] of [["server", API_PORT], ["web app", WEB_PORT]]) {
  if (!(await portIsFree(port))) {
    console.error(
      `\nPort ${port} (${name}) is already in use, most likely by an earlier run that is still open.\n` +
      "Close the other terminal window, or stop it with:\n" +
      (isWin
        ? `  Get-NetTCPConnection -LocalPort ${port} -State Listen | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }\n`
        : `  kill $(lsof -ti :${port})\n`) +
      "Or choose other ports:  API_PORT=9090 WEB_PORT=5200 pnpm dev   (PowerShell: $env:API_PORT=\"9090\"; $env:WEB_PORT=\"5200\"; pnpm dev)\n",
    );
    process.exit(1);
  }
}

start("server", ["--filter", "@workspace/api-server", "run", "dev"], {
  PORT: API_PORT,
  TEACHER_PIN: PIN,
  NODE_ENV: "development",
});
start("web", ["--filter", "@workspace/quantum-lab", "run", "dev"], {
  PORT: WEB_PORT,
  BASE_PATH: "/",
  API_PROXY_TARGET: `http://127.0.0.1:${API_PORT}`,
});

setTimeout(() => {
  console.log("\n==============================================================");
  console.log(`  Quantum Lab is starting. Open:  http://localhost:${WEB_PORT}`);
  for (const ip of lanAddresses()) console.log(`  Students on the same network:   http://${ip}:${WEB_PORT}`);
  console.log(`  Teacher PIN: ${PIN}   (change it with TEACHER_PIN=...)`);
  console.log("  Press Ctrl+C to stop.");
  console.log("==============================================================\n");
}, 4000);
