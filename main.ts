// Three Days on Warm — remake entry for the make.fun competition
// "What Your Rice Cooker Has Been Waiting to Say"
// (u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143).
//
// The first entry told the portion lie (the one-cup setting). This
// remake tells the other story the counter knows: the Warm switch
// left on for days. The program assembles the cooker's single line
// from three fragments, checks it against the gate's limits, and
// stores it as entry.txt in the output directory. Nothing here
// touches the network or the clock, so every run emits the same
// bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

// Fragment one sets the scene: the years, then the switch.
const OPENING = "Six years together, three days on Warm";
const PIVOT = " — I'm not cooking rice anymore, ";
const CLOSING = "I'm keeping your leftovers emotionally supported.";

const entryText = OPENING + PIVOT + CLOSING;

function codePointCount(text: string): number {
  return [...text].length;
}

function assertGateReady(text: string): void {
  const count = codePointCount(text);
  if (count === 0) {
    throw new Error("gate: entry text is empty");
  }
  if (count > 140) {
    throw new Error(`gate: entry text has ${count} characters, cap is 140`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry text is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: entry text must stay on one line");
  }
}

async function main(): Promise<void> {
  assertGateReady(entryText);

  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const targetFile = `${targetDir}/entry.txt`;

  await mkdir(targetDir, { recursive: true });
  await writeFile(targetFile, entryText, "utf8");

  const stored = await readFile(targetFile, "utf8");
  if (stored !== entryText) {
    throw new Error("verify: stored entry.txt differs from the line");
  }

  const digest = createHash("sha256").update(stored, "utf8").digest("hex");
  console.log(
    `entry.txt ready: ${codePointCount(stored)} characters, sha256 ${digest}`,
  );
}

await main();
