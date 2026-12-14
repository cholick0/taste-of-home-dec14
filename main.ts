import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Taste of Home: One Line, One Trick
// One home recipe line: the dish, and the single trick that makes it
// taste like home. Written to entry.txt in the output directory.
// The trick is the sambal bawang move itself: raw shallots, garlic and
// bird's-eye chillies flooded with smoking-hot oil over smashed crisp
// chicken, so the sizzle, steam and perfume arrive in one line — and
// the serving joke (Dad "just tasting" half) grows out of the cooking.
// Deterministic: no clock, no randomness, no network, stdlib only. The
// output folder is created if absent and never deleted or recreated,
// so a pre-existing mounted /output volume is safe.

const LINE =
  "Ayam geprek sambal bawang: smash shatter-crisp chicken into raw " +
  "shallots, garlic and bird's-eye chillies, flood with smoking-hot " +
  "oil till it hisses—eat it steaming, before Dad 'just tastes' half.\n";

// Fail loudly instead of writing an entry the gate would refuse: the
// sealed scorer accepts only UTF-8 text of 1 to 200 characters that is
// not only white space, and the brief asks for exactly one line.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry.txt must be 1..200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  if (!text.endsWith("\n") || text.slice(0, -1).includes("\n")) {
    throw new Error("entry.txt must be a single line ending in a newline");
  }
}

function main(): void {
  assertGate(LINE);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
