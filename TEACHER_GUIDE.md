# Teacher guide

## Before class

- Start the server with a `TEACHER_PIN` you will remember (see README).
- Open the app on your computer, choose **Teacher**, enter the PIN and write the class code on the board.
- Test one student computer: it should join with the code and show the dashboard.

## The six lessons

Each lesson is told as a story, with the maths shown by doing. Notes (with the experiment inside them), a Practice tab (tasks that check themselves), an FAQ and a quiz. Times are estimates; adjust after your first run.

| # | Lesson | Time | Driving question | Experiment inside the lesson | Students will be able to… |
| --- | --- | --- | --- | --- | --- |
| 1 | Qubits | 30 min | What happens when you ask an atom the same question twice? | Stern–Gerlach magnet chain | predict repeated and changed-basis measurements; read odds off the Bloch sphere; set a state |
| 2 | Superposition & Gates | 40 min | Is a qubit secretly 0 or 1? | Double slit, detector off and on | explain interference with H·H and two slits; use X, H, Z; **write a first circuit with a loop** |
| 3 | Entanglement | 45 min | Were the answers fixed in advance? | Bell / CHSH test | compare S with the limit of 2; build a Bell pair; **use functions; teleport a state** |
| 4 | Cryptography | 40 min | How do you know someone listened? | BB84, with and without Eve | run and sift a key; explain the 25% error rate and (¾)ᵏ; describe post-quantum defences |
| 5 | Chemistry & Drug Discovery | 25 min | Why are molecules so hard to compute? | Optimizer game (Practice tab) | explain why molecules are hard; play the optimizer in a VQE-style game |
| 6 | Algorithms | 35 min | When is quantum actually faster? | Deutsch–Jozsa and Grover in the Circuit Lab | build a Deutsch–Jozsa circuit in code; explain Grover and Shor's idea |

**Running an experiment page:** students write a prediction first (2 min), run it (5 min), answer the questions in the text in pairs (3 min), then press **Show the explanation**. Quiz answers are shuffled on each attempt. In **Present** mode the experiment runs on the slide. Each synced student's experiment runs independently, so their numbers will differ: collect a few and compare.

Coding is introduced gently inside lessons 2, 3 and 6: variables, `for` loops, `if`, functions (`def`), `print`. The Circuit Lab's **Code** tab runs a small Python-style language and shows the circuit on the **Grid** tab; **Grid → code** goes the other way. No Python knowledge is needed in advance, but prior exposure to any programming helps. Students who struggle can stay on the grid; every task can be done there except the "Code:" ones.

## Suggested plans

- **Six sessions of 45 minutes:** one lesson per session: notes and experiment (use **Present**), practice, quiz. Set unfinished practice as follow-up.
- **Two sessions:** session 1 = lessons 1–3 with practice; session 2 = lessons 4–6 as discussion plus the circuit lab.
- **One session (60 min):** lesson 1 story and magnet chain (15 min), lesson 2 H·H and double slit (20 min), build a Bell pair together (15 min), quiz and feedback (10 min).

Self-teaching mode (Dashboard) unlocks one lesson per day from the start date for classes that meet daily.

## During class

- **Sync:** while students are synced they see what you do. Ask them to unsync for free exploration and re-sync to rejoin you.
- **Broadcast:** send a short message (280 characters) to every student.
- **Class tab:** see who is online, quiz scores per lesson, and practice tasks finished.

## After class

- Ask students to press **Feedback**. It is anonymous. Download progress and survey as CSV from the **Class** tab before closing the browser; progress is held in memory and is cleared when the server restarts or the class has been empty for `ROOM_IDLE_MINUTES`.

## Troubleshooting

- *A student's code shows an error*: the message names the line and what is wrong. The most common causes are a missing colon after `for ...`, lines inside a loop that are not indented, and misspelled gate names. The cheat sheet in the Code tab lists every command.

- *"No class with that code"*: the code is 4 characters; check it, and that the server was not restarted.
- *Student shows "Connection lost"*: the app reconnects by itself. If the server restarted, they must join again.
- *Forgot the PIN*: restart the server with a new `TEACHER_PIN` (this ends running classes).
- *Sphere is blank*: the browser needs WebGL; try another browser or update graphics drivers.
