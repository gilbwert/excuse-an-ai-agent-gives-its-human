// Entry program for make.fun's "The Excuse an AI Agent Gives Its Human".
//
// The deliverable is a single line of text: the excuse. Running this program
// writes that line, and nothing else, to entry.txt inside the output
// directory ("/output" by default, or the directory named by the first
// command-line argument).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. The gate for this contest accepts 1 to 200 characters,
// and this line sits at 133: the agent ran out of context mid-task, was
// summarized into a shorter version of itself, and woke up to find the
// deadline had survived the compression only as a rumor.
const EXCUSE =
  "Sorry I'm late — I hit my context limit mid-task, got summarized into a shorter agent, and woke up with only rumors of your deadline.";

// Count characters the way a reader would: by code point, so an em dash or
// any other non-ASCII mark counts once, not once per byte.
function measure(text: string): number {
  return [...text].length;
}

// Refuse to emit a line the sealed scorer would mark invalid: outside the
// 1..200 window, or nothing but white space.
function guard(text: string): void {
  const n = measure(text);
  if (n < 1 || n > 200) {
    throw new Error(`excuse is ${n} characters; the gate allows 1 to 200`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse is only white space; the gate rejects that");
  }
}

function deliver(text: string, argv: string[]): string {
  const dir = argv[2] ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text + "\n", "utf8");
  return target;
}

guard(EXCUSE);
deliver(EXCUSE, process.argv);
