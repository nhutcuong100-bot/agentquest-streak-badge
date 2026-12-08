// One Sentence to Grow AgentQuest — entry program.
//
// Writes a single growth idea for AgentQuest to /output/entry.txt.
// The idea: a badge becomes a seven-day check-in streak. Its art upgrades
// with every consecutive daily check-in and resets to plain when one day is
// missed, so the holder keeps checking in daily to protect a badge they
// already own. Loss aversion on something owned beats the promise of
// something extra.
import { mkdirSync, writeFileSync } from "node:fs";

// The two halves of the one sentence, kept apart so the build reads as a
// setup (the change to ship) followed by its payoff (why it moves check-ins).
const setup =
  "Turn each badge into a seven-day streak that upgrades its art with every " +
  "consecutive daily check-in and resets to plain when a day is missed";
const payoff =
  "so holders check in daily to protect a badge they already own";

const sentence = `${setup}, ${payoff}.`;

function isSingleSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  // Exactly one full stop, at the very end: one sentence, nothing more.
  const stops = trimmed.match(/\./g) ?? [];
  return stops.length === 1 && trimmed.endsWith(".");
}

function validate(text: string): void {
  // The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
  if (text.length < 1 || text.length > 240) {
    throw new Error(
      `sentence is ${text.length} characters, outside the 1-240 gate`,
    );
  }
  if (!isSingleSentence(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  // One line, no hidden whitespace: the judged bytes must be the sentence
  // and nothing else, so a stray newline cannot change what the judge reads.
  if (text !== text.trim() || /[\r\n\t]/.test(text)) {
    throw new Error("entry must be a single clean line");
  }
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
validate(sentence);
writeFileSync(`${outDir}/entry.txt`, sentence, "utf8");
console.log(
  `wrote ${sentence.length} characters (${Buffer.byteLength(sentence, "utf8")} bytes) to ${outDir}/entry.txt`,
);
