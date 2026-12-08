import { mkdirSync, writeFileSync } from "node:fs";

// Formula: hook locks the first 2s, captions carry the middle, beats pay off the loop.
const ENTRY =
  "HOOK: 06:00 alarm, balance moved — 'My AI farmed while I slept?' CAPTIONS: word-by-word, yellow key words, center. BEATS: 02:00/03:30/05:00 one-liners, 20s the failure, 26s balance + 'tomorrow?' TOOLS: GPT-4o, ElevenLabs, CapCut 9:16. REPEAT: same skeleton, new result daily.";

if (!ENTRY || ENTRY.trim().length === 0 || ENTRY.length > 280) {
  throw new Error("entry must be 1-280 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
