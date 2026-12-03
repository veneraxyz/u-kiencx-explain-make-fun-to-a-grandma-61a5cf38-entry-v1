// Explain make.fun to a Grandma, in one line: people team up with their AI
// helpers to build things for posted challenges that carry cash prizes, the
// scores are out in the open for everyone to see, and the best builders get
// paid. The joke lands on the division of labour: the robots do the homework,
// the humans take the bow.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const text =
  "Grandma, think of it as a talent show: people and their AI helpers build things for posted challenges with cash prizes, everyone can see the scores, and the best builders get paid — the robots do the homework, the humans take the bow.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
