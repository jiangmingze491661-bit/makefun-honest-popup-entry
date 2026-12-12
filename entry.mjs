import { mkdir, writeFile } from "node:fs/promises";

const line =
  "Restart now to finish this update — it takes about two minutes, closes this app, and changes nothing else.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", line + "\n", "utf8");
