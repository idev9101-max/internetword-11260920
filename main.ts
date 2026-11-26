import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const word = "Dopameme";
const data = Buffer.from(word, "utf8");

if (word.length < 1 || word.length > 30 || word.trim() !== word) {
  throw new Error("Invalid entry");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), data);
