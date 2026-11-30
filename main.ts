// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry.
// A small deterministic program that assembles one complete donut recipe
// for 1 kg of high-protein flour and writes it to entry.txt.
// Gate: entry.txt must be UTF-8 text of 1 to 1000 characters.
import { mkdirSync, writeFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const TITLE = "1-KG HIGH-PROTEIN DONUTS — soft, golden, never greasy.";

const DOUGH =
  "Dough: 1000 g high-protein flour, 420 ml warm milk (40°C), 15 g instant yeast, 120 g sugar, 12 g salt, 2 eggs (100 g), 80 g soft butter.";

const STEPS = [
  "1. Mix flour, yeast, sugar and salt. Add milk and eggs; knead 10 min until smooth.",
  "2. Knead in butter, 5 min more. Rest 20 min so strong flour relaxes.",
  "3. Proof 60 min at 28°C until doubled. Roll 1.5 cm thick; cut 8 cm rings.",
  "4. Proof rings 35 min until puffy. Fry at 175°C, 70 sec a side, until deep gold. Drain on a rack.",
];

const TOPPINGS =
  "Toppings: Vanilla glaze — 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla. Cinnamon sugar — 100 g sugar, 2 tsp cinnamon; toss while warm.";

const TIPS =
  "Tips: (1) Hold oil at 175°C — cooler oil soaks in, hotter burns the outside. (2) Do not over-proof; the poke test: a dent springs back slowly. (3) Rest the dough before shaping so high-protein gluten relaxes and donuts stay soft.";

function buildRecipe(): string {
  return [TITLE, "", DOUGH, "", ...STEPS, "", TOPPINGS, "", TIPS].join("\n");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // /output may be a mounted directory: empty its CONTENTS, never remove it.
  mkdirSync(outDir, { recursive: true });
  for (const entry of readdirSync(outDir)) {
    rmSync(join(outDir, entry), { recursive: true, force: true });
  }
  const text = buildRecipe();
  // Fail fast if any of the seven required ingredients is missing.
  for (const need of ["flour", "yeast", "sugar", "eggs", "milk", "butter", "salt"]) {
    if (!text.toLowerCase().includes(need)) {
      throw new Error(`recipe is missing required ingredient: ${need}`);
    }
  }
  if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
    throw new Error(`entry.txt must be 1-1000 chars, got ${text.length}`);
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
