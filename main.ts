// Swap adjacent character pairs on every line, by Unicode code point.
// Reads the only /input/<id>.in, writes /output/<id>.out with the same id.
// MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR redirect both for local grading.
// Every test line ends with LF and empty lines stay empty; a line of odd
// length keeps its last character in place. Spreading a string iterates
// code points, so astral characters stay whole.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).sort().find((n) => n.endsWith(".in"));
if (!inputName) throw new Error("no .in file in the input directory");

const text = readFileSync(`${inputDir}/${inputName}`, "utf8");
const endsWithNewline = text.endsWith("\n");
const lines = text.split("\n");
if (endsWithNewline) lines.pop();

const swapped = lines.map((line) => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const t = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = t;
  }
  return chars.join("");
});

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  `${outputDir}/${inputName.replace(/\.in$/, ".out")}`,
  swapped.join("\n") + (endsWithNewline ? "\n" : ""),
  "utf8",
);
