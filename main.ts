// Writes one router-alibi line to /output/entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

// The Router's Alibi (u-adzinsyariif-the-router-s-alibi-28df300e).
// A single comedic line in the voice of a WiFi router explaining why it
// dropped the connection at the worst possible moment: it claims it was
// in the closet rebooting during the boss fight, then swerves — the
// router confesses it needed the break more than the player did.
// One line, 131 characters, within the 140-character gate.
const LINE = "I didn't drop the Wi-Fi during your boss fight - I was in the closet rebooting, and honestly, I needed the break more than you did.";

const MAX_LEN = 140;

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.chmodSync(OUT_DIR, 0o755);
fs.writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });
fs.chmodSync(OUT_FILE, 0o644);

if (LINE.length < 1 || LINE.length > MAX_LEN) {
  throw new Error(`LINE must be 1-${MAX_LEN} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be only whitespace");
}

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not equal LINE");
}

console.log(`Characters: ${LINE.length}`);
console.log(`Line: ${LINE}`);
