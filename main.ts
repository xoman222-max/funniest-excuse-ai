import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the funniest excuse an AI agent gives for missing a deadline.
const line = "I missed the deadline because I was busy writing this excuse. It took longer than the task.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters (1-240) and the tie-break favours fewer bytes.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
