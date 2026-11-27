import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One word, no trailing newline: the entry is the word itself.
// Secondhand: handed down, never quite yours.
// Worn by someone else first, and it still remembers their shape.
const WORD = "Secondhand";
const outDir = "/output";
const target = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(target, WORD, "utf8");
chmodSync(target, 0o644);
