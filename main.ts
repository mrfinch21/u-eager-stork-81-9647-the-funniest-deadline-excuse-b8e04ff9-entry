import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Deadline Excuse — one line, at most 120 characters.
// The excuse: stuck in the elevator with the client, and the delay itself
// produced a bigger job than the deadline it killed.
const excuse =
  "I got stuck in the elevator with the client, and by the time they freed us I'd agreed to rewrite the whole thing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
