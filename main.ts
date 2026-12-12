// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// A short letter to a friend after their first crypto mistake.
const entry = [
  "Hey,",
  "First: breathe. That hollow feeling in your stomach is not a verdict on you — it's tuition, and nearly everyone here has paid some version of it.",
  "My version was aping into a coin at midnight because a stranger's chart had an arrow on it. The lesson that stayed: if I can't explain why I'm buying in one calm sentence, I'm not investing, I'm just renting someone else's excitement.",
  "So no revenge trades tonight. Close the app, eat something warm, and let tomorrow-you make the next decision with a clear head and a smaller size.",
  "You're still my favourite person to learn this with. One mistake is a story, not a summary of you.",
  "Love, me",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
