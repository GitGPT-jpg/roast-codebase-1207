import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const line = "Your repo has TODOs older than your users, a utils.js nobody dares open, and exactly one test: deploying on Friday.";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
