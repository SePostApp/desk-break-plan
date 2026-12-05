import { mkdirSync, writeFileSync } from "node:fs";

// Seven-day desk-break plan: 742 chars (gate: 1-1000).
// One routine per day, 5 minutes or less, no equipment:
// stretches, eye rest, posture work and a breathing reset.
const PLAN = `Day 1 - Neck & shoulders: slow neck rolls 30s each way, shoulder shrugs x10, chin tucks x10. 5 min.
Day 2 - Eyes: 20-20-20 rule - every 20 min, look 20 feet away for 20s; palm your eyes 1 min; slow blinks x20. 5 min.
Day 3 - Spine: seated twist 30s each side, chair cat-cow 1 min, chest opener against the chair back 1 min. 5 min.
Day 4 - Hands & wrists: wrist circles 30s each way, finger spreads x10, prayer stretch 30s. 4 min.
Day 5 - Legs: seated marches 1 min, ankle circles 30s each foot, stand and calf raises x10. 5 min.
Day 6 - Breathing reset: box breathing 4-4-4-4 for 5 rounds, drop your shoulders, slow exhales. 5 min.
Day 7 - Full reset: your favourite move from Days 1-6 for 2 min, a 2-min walk, 1 min of slow breathing. 5 min.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLAN, "utf8");
