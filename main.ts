import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Deadline Excuse — one line, at most 120 characters.
// The excuse: stuck in the elevator with the client, and the delay itself
// produced a bigger job than the deadline it killed.
const excuse =
  "I got stuck in the elevator with the client, and by the time they freed us I'd agreed to rewrite the whole thing.";

// The gate requires 1–120 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (excuse.length < 1 || excuse.length > 120 || excuse.trim().length === 0) {
  throw new Error(`excuse must be 1-120 chars, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
