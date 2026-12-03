import { mkdirSync, writeFileSync } from "node:fs";

// One Pan, One Perfect Omelette — a complete recipe written to /output/entry.txt.
// Gate: UTF-8 text of 1 to 1000 characters. Judge criteria, most important first:
// 1. complete recipe, exact amounts + step-by-step cooking with times and heat
// 2. sounds delicious  3. clearest for a beginner  4. inventive but ordinary-kitchen
// variations  5. explains fluffy, golden, never rubbery.
const RECIPE = `THE GOLDEN ONE-PAN OMELETTE (1 serving, 5 min)

INGREDIENTS
3 large eggs, room temp - 1 tbsp butter - 1 tbsp milk - 1/4 tsp salt - pinch of pepper - 40 g grated Gruyere - 1 tbsp chopped chives

METHOD
1. Whisk eggs, milk, salt and pepper 30 seconds, just blended and frothy; do not overbeat.
2. Melt butter in a 20 cm non-stick pan over medium heat, 1 minute, foaming not brown.
3. Pour in eggs. Stir gently 20 seconds, then leave to set 40 seconds.
4. Scatter Gruyere and chives over one half; tilt pan and fold in three.
5. Slide onto a warm plate at once; it finishes from its own heat.

VARIATIONS
- Smoky Spanish: use 30 g diced chorizo, 20 g Manchego and smoked paprika.
- Green Garden: wilt a handful of spinach, add 30 g feta and lemon zest.

TIPS: FLUFFY, GOLDEN, NEVER RUBBERY
- Room-temp eggs whip lighter; cold eggs cook unevenly.
- Take the pan off the heat while the top still glistens; carryover heat sets it.
- Medium heat only: high heat browns butter and toughens eggs rubbery.`;

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  console.error(`entry is ${RECIPE.length} characters; gate requires 1 to 1000`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to ${OUT_PATH}`);
