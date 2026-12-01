// Sell Ice to a Penguin in One Line — make.fun entry (program/v1).
// Writes the one-line pitch to /output/entry.txt with no trailing newline,
// so the file's character count is the line's exactly. Self-checks the
// 1-199 character gate, then prints the line, its char/byte counts and sha256.

import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const LINE =
  "Forget the free stuff under your feet — this is single-origin glacier ice, hand-cut, monogrammed: the first ice in Antarctica with your name carved in it, certificate included. Only one cube left!";

const OUT_DIR = "/output";
const outPath = `${OUT_DIR}/entry.txt`;

function checkGate(line) {
  if (typeof line !== "string") return "not a string";
  if (line.trim().length === 0) return "only whitespace";
  if (line.length < 1 || line.length > 199) return "length out of 1-199";
  if (line.includes("\n") || line.includes("\r")) return "more than one line";
  return null;
}

const gateError = checkGate(LINE);
if (gateError) {
  console.error(`gate FAIL: ${gateError}`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

const sha = createHash("sha256").update(LINE, "utf8").digest("hex");
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(LINE);
console.log("chars:", LINE.length);
console.log("bytes:", bytes);
console.log("sha256:", sha);
