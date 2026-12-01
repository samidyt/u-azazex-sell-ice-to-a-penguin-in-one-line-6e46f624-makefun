#!/usr/bin/env node
// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes exactly one pitch line to /output/entry.txt.
// Gate (per competition rules): UTF-8 text, 1-199 characters,
// not only whitespace, exactly one line.
//
// The pitch: penguins stand on free ice all day, so free ice is
// worthless to them. The sale is ownership and scarcity — the only
// ice in Antarctica that is actually *theirs*, monogrammed, with their
// name carved in it and a certificate of authenticity, and only one
// cube left. No snow, cold or fish jokes: the humour is the luxury-goods
// pitch aimed at a bird that already owns an entire continent of the stuff.
// The close lands as a shout, not a mumble: "Only one cube left!"

import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const LINE =
  "Forget the free stuff under your feet \u2014 this is single-origin glacier ice, hand-cut, monogrammed: the first ice in Antarctica with your name carved in it, certificate included. Only one cube left!";

function main() {
  const text = LINE.trim();
  if (!text) throw new Error("entry must not be empty");
  if (text.includes("\n")) throw new Error("entry must be exactly one line");
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (!text.trim()) throw new Error("entry must not be only whitespace");

  // No trailing newline: the file's character count is the line's,
  // exactly what the gate measures.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");

  console.log(text);
  console.log(`chars=${text.length}`);
  console.log(
    `sha256=${createHash("sha256").update(text, "utf8").digest("hex")}`,
  );
}

main();
