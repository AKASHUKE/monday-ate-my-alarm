// Monday Ate My Alarm — funniest one-line excuse, make.fun entry.
// A tighter 160-character budget, so every beat has to land.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const budget = 160;
const excuse =
  "Sorry — Monday ate my alarm, the bus left early, and I sprinted in with toothpaste on my chin and my shirt inside out: a walking before photo.";

if (excuse.trim() === "") {
  throw new Error("excuse is empty");
} else if (excuse !== excuse.trim()) {
  throw new Error("excuse has stray leading or trailing space");
} else if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must fit on one line");
} else if (excuse.length > budget) {
  throw new Error(`excuse is ${excuse.length} chars; budget is ${budget}`);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), excuse + "\n", "utf8");

console.log(excuse);
console.log(`${excuse.length}/${budget} characters used`);
