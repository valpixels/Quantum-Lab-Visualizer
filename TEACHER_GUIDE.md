# Teacher guide

## Before class

- Start the server with a `TEACHER_PIN` you will remember (see README).
- Open the app on your computer, choose **Teacher**, enter the PIN and write the class code on the board.
- Test one student computer: it should join with the code and show the dashboard.

## The six lessons

Each lesson is told as a story, with the maths shown by doing. Notes, a Practice tab (tasks that check themselves), an FAQ and a quiz.

| # | Lesson | Time | The story | Students will be able to… |
| --- | --- | --- | --- | --- |
| 1 | Qubits | 20 min | Stern–Gerlach, 1922 | explain how a qubit differs from a bit; read odds off the Bloch sphere; set a state |
| 2 | Superposition & Gates | 30 min | The qubit that flips back (H·H) | use X, H, Z; explain interference; **write their first circuit in code, with a loop** |
| 3 | Entanglement | 35 min | Einstein vs Bell; teleportation | build a Bell pair; explain why 2ⁿ matters; **use functions and loops; teleport a state** |
| 4 | Cryptography | 30 min | Alice, Bob and Eve | explain "harvest now, decrypt later", BB84 and post-quantum defences |
| 5 | Chemistry & Drug Discovery | 25 min | Feynman 1981; the molecule that feeds the world | explain why molecules are hard; play the optimizer in a VQE-style game |
| 6 | Algorithms | 35 min | The phone book; the rhythm in remainders | build a Deutsch–Jozsa circuit in code; explain Grover and Shor's idea |

Coding is introduced gently inside lessons 2, 3 and 6: variables, `for` loops, `if`, functions (`def`), `print`. The Circuit Lab's **Code** tab runs a small Python-style language and shows the circuit on the **Grid** tab; **Grid → code** goes the other way. No Python knowledge is needed in advance, but prior exposure to any programming helps. Students who struggle can stay on the grid; every task can be done there except the "Code:" ones.

## Suggested plans

- **Six sessions:** one lesson per session: 10 min notes (use **Present**), 10 min practice, 5 min quiz.
- **Two sessions:** session 1 = lessons 1–3 with practice; session 2 = lessons 4–6 as discussion plus the circuit lab.
- **One session (60 min):** lesson 1 story and Bloch sphere (15 min), lesson 2 sections 2–3 (H·H interference) (15 min), build a Bell pair together (15 min), quiz and feedback (15 min).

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
