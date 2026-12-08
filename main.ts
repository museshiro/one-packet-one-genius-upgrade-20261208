import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one upgrade: dried shrimp simmered in the broth.
const LINE = "Simmer a handful of dried shrimp in the broth until they swell pink and plump, and the packet soup turns briny and glossy, coating each noodle and smelling of the sea at dawn.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
