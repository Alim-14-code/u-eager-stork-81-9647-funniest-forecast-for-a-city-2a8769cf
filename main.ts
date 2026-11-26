import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Funniest forecast for a city that does not exist.
// The forecast line lives in entry.txt next to this file; this program
// copies it verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The city is invented, the weather is invented, the umbrella is gone.
const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Forecast delivered: ${entry.trim().length} chars written to ${outPath}`);
