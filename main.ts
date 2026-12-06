// Three Days on Warm — make.fun remake entry for
// u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
// ("What Your Rice Cooker Has Been Waiting to Say").
//
// A new line, from a different corner of the counter than the first
// entry: not the portion lie, but the Warm switch. Writes one fixed
// line in the voice of a rice cooker to
// $MAKEFUN_OUTPUT_DIR/entry.txt (the grader's /output/entry.txt).
// The gate takes UTF-8 text of 1 to 140 characters that is not only
// white space, and the judge reads exactly the bytes written, so the
// line is written with no trailing newline. Node standard library
// only, fully deterministic: the same bytes on every run.
//
// Outside the grader's container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Six years together, three days on Warm — I'm not cooking rice anymore, I'm keeping your leftovers emotionally supported.";

// The entry must be exactly one line: no embedded newline allowed.
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}

const LINE_SHA256 = createHash("sha256").update(LINE, "utf8").digest("hex");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the file on disk must be exactly the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}

console.log(`Wrote ${outPath} (${LINE.length} characters, sha256 ${LINE_SHA256})`);
