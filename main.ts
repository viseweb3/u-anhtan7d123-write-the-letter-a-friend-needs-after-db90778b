// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// A short, warm letter to a friend after their first crypto mistake, about reading the middle of an address out loud.
const entry = "Hey,\nI know that sick, hot feeling — staring at the screen, replaying the one click you'd undo. I did the same after sending money to an address that only looked right; I checked the start and the end and called that careful.\nHere's the lesson that stuck: slow is not stupid. Read the middle out loud, every time, especially when you're sure. Shame makes you rush to win it back, and rushing is where the second mistake lives.\nYou lost money, not your worth, and not your future in this. Eat something, sleep, then come back smaller and steadier. I'll sit with you for the next one — we'll read it together.\nLove, me";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
