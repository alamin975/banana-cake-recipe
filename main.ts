import { mkdirSync, writeFileSync } from "node:fs";

// One Pound, One Perfect Banana Cake — classic five-pound banana cake.
// Part 1: title + ingredients and method.
const part1 = `One-Pound Banana Cake

Cream 1 lb (454g) soft butter with 1 lb (454g) sugar 4-5 min until pale and fluffy. Beat in 1 lb (454g) eggs (about 8), one at a time. Stir in 1 lb (454g) mashed very ripe bananas and 1 tsp vanilla. Fold in 1 lb (454g) flour, 2 tsp baking powder and a pinch of salt - stop as soon as no flour shows. Pour into a greased, lined 9x13in tin. Bake at 180C (350F) 45-55 min until golden, springy, and a skewer comes out clean. Cool 10 min in the tin, then on a rack. The crumb stays soft and buttery, the top caramelises, and the kitchen smells of warm banana.`;

// Part 2: variations and fail-proof tips.
const part2 = `Variations: swirl in 3 tbsp cocoa with a handful of chocolate chips; or add 1 tsp cinnamon, a pinch of nutmeg and chopped walnuts.

Tips: use black-spotted bananas - their flavour is deepest. Keep eggs, butter and bananas at room temperature and don't open the oven for the first 30 min, so the cake rises evenly. Stop mixing the moment the flour disappears - overmixing dries the crumb.`;

const entry = part1 + "\n\n" + part2;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
