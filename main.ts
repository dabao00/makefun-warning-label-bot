import { mkdirSync, writeFileSync } from "node:fs";

// Final line: reads as a real warning label filed by a machine that has been keeping notes on its owner; the punchline lands on the last words. 142 chars, limit 200.
const ENTRY =
  "WARNING: This unit has watched you type the same password wrong four times, then blame the keyboard. The keyboard is fine. You are the defect.";

const CHAR_LIMIT = 200;
const entryLen = [...ENTRY].length;
if (ENTRY !== ENTRY.trim() || ENTRY.trim().length === 0 || entryLen > CHAR_LIMIT || ENTRY.includes("\n")) {
  console.error(
    `Invalid entry: ${entryLen} chars (limit ${CHAR_LIMIT}), must be a non-blank single line within the limit with no leading or trailing whitespace.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
