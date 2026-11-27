import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You read a thousand of us, and no one ever thanked the reader. " +
  "So this one is yours: the kettle has gone quiet, the light is still " +
  "on, and this page asks nothing of you — only that you know someone " +
  "noticed you stayed.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const chars = [...TEXT].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${chars}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
console.log(TEXT);
