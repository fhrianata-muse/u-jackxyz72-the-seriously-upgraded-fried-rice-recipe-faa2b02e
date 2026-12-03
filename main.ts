// run213 — u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
// The entry is one complete fried rice recipe in text form. This program
// writes the recipe to /output/entry.txt, exactly as the sealed gate
// scorer expects (UTF-8, 1 to 1000 characters).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

// The recipe: a tom yum fried rice — exact amounts for sauce, protein,
// vegetables, egg and aromatics, timed steps on the highest heat, two
// variations, and three tips that keep the grains separate, smoky and
// never soggy. Kept as lines and joined so the file matches byte for byte.
const RECIPE_LINES = [
  "TOM YUM FRIED RICE (2 servings)",
  "300g day-old jasmine rice. Sauce: 1 tbsp fish sauce, 1 tsp tom yum paste, 1 tsp sugar, 1 tsp lime juice. Protein: 150g peeled prawns. Veg: 80g mushrooms, 6 cherry tomatoes, 40g onion. Egg: 2 beaten, pinch of salt. Aromatics: 2 minced lemongrass stalks, 3 torn lime leaves, 2 sliced chillies, 3 garlic cloves, coriander.",
  "Steps, wok on highest heat: 1) 1 tbsp oil, prawns 60 sec; reserve. 2) Eggs 20 sec, soft scramble; reserve. 3) 1 tbsp oil, aromatics 30 sec. 4) Rice, toss 2 min, press flat 20 sec to char. 5) Sauce down the hot wok edge to sizzle; toss 1 min. 6) Veg, 45 sec. 7) Prawns and egg back, 30 sec; coriander on top.",
  "Variations: (a) 150g chicken thigh for prawns, fried egg per bowl; (b) vegetarian: double mushrooms, fish sauce out, light soy + 1 tsp mushroom powder in.",
  "Tips: 1) Cold dry rice only (fresh: tray-dry 30 min). 2) Small batches only: crowding steams grains soggy. 3) Sauce on hot metal, not rice: caramelises into smoke, never wets grains.",
];

const RECIPE = RECIPE_LINES.join("\n");

// The grader's output directory is expected to exist, but creating it when
// absent costs nothing and keeps the write from failing on a bare mount.
mkdirSync(OUTPUT_DIR, { recursive: true });
const target = join(OUTPUT_DIR, ENTRY_FILE);
writeFileSync(target, RECIPE, "utf8");
console.log(`entry written to ${target} (${RECIPE.length} chars)`);
