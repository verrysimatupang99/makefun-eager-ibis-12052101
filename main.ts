import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const occasion = "For our seventeenth anniversary";
const outing = "my wife let me take her to the Moon";
const meal = "our crater-side table was dusty, the soup grittier, the service stuck in 1972";
const judgment = "she scored one star in the windless dust";
const consequence = "a million years of bad publicity";

const review = `${occasion}, ${outing}: ${meal}, so ${judgment}—${consequence}.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), review, "utf8");
