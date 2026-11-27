import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One word, no trailing newline: the entry is the word itself.
// Secondhand: handed down, never quite yours.
const WORD = "Secondhand";
const outDir = "/output";
const target = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(target, WORD, "utf8");
chmodSync(target, 0o644);
