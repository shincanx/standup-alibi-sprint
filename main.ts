import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for missing the morning standup: the noise-cancelling
// headphones did their job too well and cancelled the meeting itself.
// The twist lands in the middle of the sentence, and the payoff — ten
// minutes nodding along to silence — is concrete, relatable, and sounds
// like something a person would really say.
const TEXT = `Sorry I missed standup — my noise-cancelling headphones cancelled the meeting itself, so I spent ten minutes nodding along to silence.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Self-check gate: the sealed scorer only accepts 1-180 characters of
// UTF-8 text, not only whitespace, and the task wants a single sentence.
// Refuse loudly instead of writing an entry the gate would reject.
if (TEXT.length < 1 || TEXT.length > 180) {
  throw new Error(`entry.txt must be 1-180 characters, got ${TEXT.length}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (TEXT.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}
const sentenceEnders = (TEXT.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !TEXT.endsWith(".")) {
  throw new Error(
    `entry.txt must be exactly one sentence, found ${sentenceEnders} sentence-ending marks`,
  );
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`Wrote ${TEXT.length} characters to ${join(outDir, "entry.txt")}`);
