import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Error: token budget exhausted. This error message cost the last token.";

if (line.length < 1 || line.length > 140 || !line.trim()) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
