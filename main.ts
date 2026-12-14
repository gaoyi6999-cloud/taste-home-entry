import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "Grandma's tomato-egg noodles: fry the eggs in the tomato oil first, sugar last — it tastes like being called in from the yard at dusk.";
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");
console.log(line);
console.log("Taste of home, ready.");
