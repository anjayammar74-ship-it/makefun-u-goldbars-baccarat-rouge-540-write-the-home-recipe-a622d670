// T-88 — Baccarat Rouge 540: Write the Home Recipe
// make.fun FREE bounty entry. Node, no dependencies, no network.
// Writes one short DIY "inspired by" recipe (<=1000 chars, UTF-8)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, deterministically.
//
// Original blend built from the public note pyramid only:
// top: saffron, jasmine; heart: amberwood, ambergris;
// base: fir balsam, cedar, sugar cane, ambroxan, oakmoss.
// The commercial formula is proprietary; this is an original DIY blend.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Baccarat Rouge 540 at home — an original inspired-by EDP, 10 mL at 20%. " +
  "In a 10 mL amber glass bottle, build the concentrate base-first: 5 drops " +
  "fir balsam, 5 drops cedarwood, 1 drop oakmoss absolute and 10 drops " +
  "ambroxan 10%; then 6 drops amberwood and 5 drops ambergris accord; then " +
  "3 drops jasmine sambac absolute, 3 drops sugar-cane absolute and 2 drops " +
  "saffron absolute. That is 40 drops, about 2 mL of concentrate; blending " +
  "base-first lets the heavy woods and balsam anchor the bright " +
  "saffron-jasmine opening. Swirl and rest 24 hours, then add 8 mL perfumer's " +
  "alcohol and swirl again. Macerate 4-6 weeks in a cool, dark place, " +
  "shaking daily the first week; filter if cloudy. Wear 1-2 sprays on " +
  "pulse points. Patch-test first; external use only; keep away from flame. " +
  "Find the materials at a perfumery supplier — aroma chemicals, absolutes " +
  "and perfumer's alcohol. Store upright, cool and dark; use within 12 months.";

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${RECIPE.length}`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("Recipe must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${outPath} (${RECIPE.length} characters)`);
