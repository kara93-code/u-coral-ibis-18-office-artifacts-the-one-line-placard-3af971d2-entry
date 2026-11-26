// Office Artifacts: The One-Line Placard Contest — version B: the sticky note.
// Writes the one-line museum placard to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output).
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sticky Note, c. 1998, yellow paper, weak adhesive. Gift of P. Novak. Prayers were stuck to the temple wall; those that fell within the hour were considered answered.";

if (!entry.trim() || entry.trim() !== entry || entry.includes("\n")) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

if (entry.length < 1 || entry.length > 180) {
  console.error(`entry is ${entry.length} characters, must be 1-180`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, entry + "\n", "utf8");
chmodSync(target, 0o644);

// Read it back and confirm what landed on disk is exactly the entry.
const onDisk = readFileSync(target, "utf8").replace(/\n$/, "");
if (onDisk !== entry) {
  console.error("written entry does not match");
  process.exit(1);
}
console.log(`wrote ${target} (${entry.length} characters, 1 line)`);
