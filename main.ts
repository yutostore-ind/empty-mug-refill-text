import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "u up? it's 3pm, i'm empty — refill me before the kettle whistles at someone else again";

const MAX_ENTRY_CHARS = 159;
if (LINE.trim().length === 0 || LINE.length > MAX_ENTRY_CHARS || LINE.includes("\n")) {
  throw new Error(`entry must be one line of at most ${MAX_ENTRY_CHARS} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n");
console.log(LINE);
