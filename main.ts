// What Your Empty Mug Texts You at 3 PM — one line of comedy: a text
// from an empty desk mug at 3 PM begging its drinker for a refill,
// inside the 160-character cap. Writes the entry to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "3pm. Empty 4h45m, handle out, ring stain fading. I saw the cafe cup in the trash, still warm. Pour me 350ml, oat milk, no lid. We never speak of her again.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-160 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 160) throw new Error(`gate: ${chars} chars, need 1-159`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Concrete specifics the joke is built on.
  for (const term of ["3pm", "Empty 4h45m, handle out, ring stain fading", "cafe cup in the trash, still warm", "Pour me 350ml, oat milk, no lid", "We never speak of her again"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
