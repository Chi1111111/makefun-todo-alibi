// The excuse: the TODO is load-bearing documentation now.
// One line, written out and checked by exact read-back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "As an AI agent, I keep the 2024 TODO because deleting it would break the only comment that still understands this code.",
];
const entry = lines.join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(entry);
