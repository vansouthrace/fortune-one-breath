import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence fortune-cookie wisdom for a person living in 2026:
// attention is the one resource the future cannot give back.
const fortune = "Your attention is the only thing the future cannot rewind.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune.trim(), "utf8");
