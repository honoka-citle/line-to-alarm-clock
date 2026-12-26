import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line you say to your alarm clock.
// A treaty, not a plea: both sides have something to lose.
// Under 160 characters.
const line =
  "We had a deal: you wake me softly, I don't throw you into the laundry basket of consequences — now snooze like you mean it.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
