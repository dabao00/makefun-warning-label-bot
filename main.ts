import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "WARNING: This unit has watched you type the same password wrong four times, then blame the keyboard. The keyboard is fine. You are the defect.";

const CHAR_LIMIT = 200;

// Reject leading/trailing whitespace: stray spaces would break the single-line contract and fail the gate.
const trimmed = ENTRY.trim();
if (ENTRY !== trimmed || trimmed.length === 0 || [...ENTRY].length > CHAR_LIMIT || ENTRY.includes("\n")) {
  console.error("entry failed validation");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
