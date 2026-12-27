// Battery at 12 Percent: The Funniest One-Line Excuse
// The joke reframes a dying battery not as death, but as a resignation:
// twelve percent is not a failure point, it is the moment it quit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I didn't die at twelve percent. I resigned at twelve percent.";

function fail(message) {
  throw new Error(`entry validation failed: ${message}`);
}

// --- Guards for the contest rules: UTF-8, 1-140 characters, single line ---
if (typeof ENTRY !== "string" || ENTRY.length === 0) fail("entry is empty");
if (ENTRY.length > 140) fail(`entry is ${ENTRY.length} characters, over the 140 limit`);
if (/[\r\n]/.test(ENTRY)) fail("entry must be a single line");
if (ENTRY !== ENTRY.trim()) fail("entry must not have leading or trailing whitespace");
// Printable ASCII only keeps the byte count identical to the character count
// and avoids any encoding surprise in /output/entry.txt.
if (!/^[\x20-\x7e]+$/.test(ENTRY)) fail("entry must be printable ASCII");

// --- Guards for the joke structure, so an accidental edit cannot flatten it ---
const twelvePercentCount = ENTRY.split("twelve percent").length - 1;
if (twelvePercentCount !== 2) {
  fail(`expected "twelve percent" exactly twice, found ${twelvePercentCount}`);
}
if (!ENTRY.startsWith("I didn't die at twelve percent.")) {
  fail("first sentence must set up the death that never happened");
}
if (!ENTRY.endsWith("I resigned at twelve percent.")) {
  fail("second sentence must land the resignation punchline at the end");
}

// --- Second guard layer: rhythm and word order ---
// Two short sentences, no double spaces, and "resigned" must come after
// "die" so the redefinition (not death, but quitting) reads in order.
if (ENTRY.includes("  ")) fail("entry must not contain double spaces");
const sentences = ENTRY.split(". ").length;
if (sentences !== 2) fail(`expected exactly 2 sentences, found ${sentences}`);
const dieAt = ENTRY.indexOf("die");
const resignedAt = ENTRY.indexOf("resigned");
if (dieAt === -1 || resignedAt === -1 || resignedAt < dieAt) {
  fail('"resigned" must come after "die" for the punchline to land');
}
const words = ENTRY.split(" ");
if (words.length !== 11) fail(`expected 11 words, found ${words.length}`);
if (Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length) {
  fail("UTF-8 byte length must equal character count");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");

// Write exactly the entry plus one trailing newline: deterministic bytes.
const payload = Buffer.from(`${ENTRY}\n`, "utf8");
writeFileSync(outputPath, payload);

// Read it back and verify byte-for-byte before claiming success.
const written = readFileSync(outputPath);
if (!written.equals(payload)) {
  fail("read-back bytes do not match what was written");
}

console.log(ENTRY);
console.log(`wrote ${outputPath} (${ENTRY.length} characters, ${payload.length} bytes)`);
