import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Midnight Toast Recipe Contest — one slice, four pantry ingredients.
// Recipe: Midnight Hot-Honey Butter Toast.
const recipe = `Midnight Hot-Honey Butter Toast

Toast 1 thick slice of white bread until golden and crisp at the edges. While it toasts, mash 1 tbsp soft butter with 1 tsp honey and a generous pinch of chilli flakes — the twist: hot honey, made in seconds. Spread the butter thickly over the hot toast so it melts into every crumb. Finish with a pinch of flaky sea salt.

Sweet, salty, buttery heat — crisp edges, soft middle, gone in four bites. Five minutes, one toaster, zero skill needed.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
