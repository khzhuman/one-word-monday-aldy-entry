import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word that sums up Monday: the week reboots like a computer —
// still groggy, but on again.
const WORD = "rebooting";

// Output dir comes from MAKEFUN_OUTPUT_DIR when set, else /output.
// The word is written exactly as-is: no trailing newline, no spaces.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
