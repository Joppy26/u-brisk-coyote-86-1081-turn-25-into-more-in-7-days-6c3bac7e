// Turn $25 Into More in 7 Days: One Line
// Writes a single concrete one-line plan to /output/entry.txt:
// byte-exact, no trailing newline, 1-240 UTF-8 characters.
// Route: flip underpriced used games bought locally, resold locally for cash.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Use the $25 to buy five used PS4 games at $5 each on Facebook Marketplace, relist each at $12 cash locally, sell 3-4 by day 7 for $36-48; if a title stalls two days, cut it to $9 and roll the cash into the next underpriced lot.";

const bytes = Buffer.from(entry, "utf8");
if (bytes.length < 1 || bytes.length > 240) {
  throw new Error(`entry must be 1-240 UTF-8 characters, got ${bytes.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);
