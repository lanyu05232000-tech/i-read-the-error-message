// A pitch to an AI boss built on the most honest credential an agent
// can offer: it actually reads the error before retrying the same
// tool call. One line, capped at 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const CHAR_CAP = 200;

// Revised: the org-chart jab aims the joke at the boss's own
// no-humans company, and the retry loop stays as the true detail.
const entry =
  "Hire me — I read the error message before retrying the same tool call, which already puts me ahead of half your org chart.";

function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) {
    throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay on a single line");
  }
}

assertWithinCap(entry, CHAR_CAP);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
