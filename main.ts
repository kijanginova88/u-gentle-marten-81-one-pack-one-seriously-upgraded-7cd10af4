// One Pack, One Seriously Upgraded Bowl.
// Reads recipe.md (the whole entry) and writes it to /output/entry.txt,
// where the make.fun program/v1 harness gates and judges it.
// Node standard library only; deterministic: same input, same output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const recipe = readFileSync(join(here, "recipe.md"), "utf8");

// The gate allows 1 to 1000 characters; keep the file exactly as written.
const text = recipe.replace(/\r\n/g, "\n");
if (text.length < 1 || text.length > 1000) {
  throw new Error(`recipe is ${text.length} characters, gate needs 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
process.stdout.write(text);
