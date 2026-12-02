# Quantum Lab Visualizer

A classroom module for a computer lab: six short lessons that introduce quantum technology to high-school students, with a Bloch sphere, a circuit lab you can build by dragging or by writing Python-style code, practice tasks that check themselves, and a teacher view of class progress. English and Arabic (right-to-left).

## Run it (3 steps, Windows, macOS or Linux)

1. Install [Node.js](https://nodejs.org) (version 20 or newer), then install pnpm once: `npm install -g pnpm`
2. In the project folder: `pnpm install`
3. Start everything: `pnpm dev`

That starts the server and the web app together and prints the addresses to open:

```
Open:                         http://localhost:5173
Students on the same network: http://192.168.x.x:5173
Teacher PIN: 1234
```

Students open the second address on their lab computers, so they only need one link. Press `Ctrl+C` to stop.

To choose your own PIN or ports: `TEACHER_PIN=4821 pnpm dev` on macOS/Linux, or in PowerShell `$env:TEACHER_PIN = "4821"; pnpm dev`. (`API_PORT` and `WEB_PORT` change the ports.) On Replit, both services still run from the workspace as before.

**Troubleshooting**
- *"No package.json found"*: you are in the wrong folder. A downloaded zip often has a folder inside a folder; `cd` into the one that contains `pnpm-workspace.yaml`.
- *"pnpm is not recognized"*: run `npm install -g pnpm`, then open a new terminal.
- *A port is already in use*: an earlier run is still open. Close that terminal window (or press `Ctrl+C` in it). `pnpm dev` prints the command to stop it, and you can pick other ports with `API_PORT` and `WEB_PORT`.
- *`ERR_PNPM_IGNORED_BUILDS`*: pull the latest version of the project. Its `pnpm-workspace.yaml` now lists the packages allowed to run install scripts.

The two parts can also be run separately: `pnpm --filter @workspace/api-server run dev` and `pnpm --filter @workspace/quantum-lab run dev` (defaults: ports 8080 and 5173).

### Server settings

| Variable | Default | Meaning |
| --- | --- | --- |
| `TEACHER_PIN` | random, printed at start-up | PIN a teacher enters to open a class |
| `DATA_DIR` | `artifacts/api-server/data` | Where anonymous survey answers are stored (`surveys.jsonl`) |
| `ROOM_IDLE_MINUTES` | `360` | An empty class is deleted after this long |

## How a class works

1. The teacher picks **Teacher**, enters a name and the PIN, and gets a 4-character **class code**.
2. Students pick **Student**, enter their name and the class code.
3. The teacher chooses lessons and uses the Bloch sphere and circuit lab; synced students follow along. Students can unsync to experiment, and re-sync later.
4. Students do lessons, **Practice** tasks and quizzes. Scores and finished tasks appear on the teacher's **Class** tab, which can be downloaded as CSV.
5. Refreshing the page or a short disconnect re-joins the same class and keeps progress.

## Privacy

Student names and progress live in the server's memory only, for as long as the class exists. The end-of-program survey is anonymous: answers are stored with the class code but no name, in `surveys.jsonl` on the server machine. Nothing is sent anywhere else.

## Code map

- `artifacts/quantum-lab/src/lib/quantum.ts`: statevector simulator (5 qubits), QASM export, practice-task checkers
- `artifacts/quantum-lab/src/lib/lessons/`: one file per lesson (English + Arabic text, quizzes, FAQs, circuit pictures, practice tasks); `lesson-types.ts` has the shapes
- `artifacts/quantum-lab/src/lib/pycircuit.ts`: the safe interpreter behind the Code tab (no `eval`; loops and runtime are capped)
- `artifacts/quantum-lab/src/components/`: Bloch sphere (three.js), circuit grid, practice view
- `artifacts/api-server/src/routes/quantum-ws.ts`: classes, PIN check, state sync, progress, survey

## Check your changes

```bash
pnpm run typecheck
```
