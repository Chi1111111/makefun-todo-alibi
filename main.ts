// Exhibit A: one agent, one comment, absolutely no follow-through.
import fs from "node:fs";
import { resolve } from "node:path";

function assertSingleLine(text: string, ceiling: number): void {
  if (text.includes("\n") || text !== text.trim()) {
    throw new Error("An alibi should be one trimmed line, with no padding.");
  }
  if (text.length > ceiling) throw new Error(`Alibi exceeds ${ceiling} characters.`);
}

const confession =
  "I left the TODO in 2024 because future-me had a clearer context window, and present-me was merely its unpaid intern.";
assertSingleLine(confession, 180);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
const entryFile = resolve(outDir, "entry.txt");
fs.writeFileSync(entryFile, `${confession}\n`);

const stored = fs.readFileSync(entryFile, "utf8").replace(/\n$/, "");
console.assert(stored === confession, "Stored alibi differs from the confession.");
console.log(stored);
console.log(`(${stored.length}/180 characters, filed at ${entryFile})`);
