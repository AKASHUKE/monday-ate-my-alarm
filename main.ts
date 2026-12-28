import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const title = "Monday Ate My Alarm: Your Funniest One-Line Excuse";
const limit = 160;
const expectedChars = 142;
const expectedWords = 28;
const craftNote = "A three-beat Monday pile-up \u2014 eaten alarm, early bus, toothpaste and inside-out shirt \u2014 landing on 'a walking before photo'.";

// Monday Ate My Alarm: Your Funniest One-Line Excuse — one line, limit 160 characters.
// A three-beat Monday pile-up — eaten alarm, early bus, toothpaste and inside-out shirt — landing on 'a walking before photo'.
const line = "Sorry — Monday ate my alarm, the bus left early, and I sprinted in with toothpaste on my chin and my shirt inside out: a walking before photo.";
if (line.length > limit) throw new Error(title + " line too long: " + line.length + "/" + limit);
if (line.length !== expectedChars) throw new Error("expected exactly " + expectedChars + " chars, got " + line.length);
if (line.split(" ").length !== expectedWords || !line.includes("before photo") || craftNote.length === 0) throw new Error("word count or closing beat drifted");
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
