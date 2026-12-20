// A review blurb has to earn its laugh before the reader wakes up.
// So the setup names a physical flaw anyone can picture instantly.
// Two neighbouring controls turn a sleepy press into a coin toss.
// The clock time anchors the scene at the worst possible second.
// Half-asleep is the character trait doing all the comic work here.
// A thumb is a terrible instrument for precision engineering tasks.
// Raising the stakes to employment makes a tiny gap feel enormous.
// The star rating frames the complaint as a genuine product verdict.
// No morning clichés are needed when the hardware supplies the joke.
// Every clause tightens the trap instead of explaining it further.
// The final noun lands last, where a punchline belongs in a breath.
// Brevity keeps the whole disaster readable through one bleary eye.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★☆☆☆☆ Snooze sits 2mm from Off, so at 6:30 I gamble my whole job on the width of my half-asleep thumb.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
// Revision note: the bleary thumb remains undefeated in product testing.
