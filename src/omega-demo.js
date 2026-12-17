// Real Omega run entry point. Requires @future-agi/omega-core installed
// (pending Divine's approval) and a free local model:
//   ollama serve &  ollama pull qwen2.5:3b
//   NIGHT_MODEL=ollama:qwen2.5:3b npm run demo:omega
import { readFileSync } from "node:fs";
import { runWithOmega } from "./omega-adapter.js";

const items = JSON.parse(
  readFileSync(new URL("../data/sample-requests.json", import.meta.url), "utf8"),
);
const result = await runWithOmega(items);
console.log(`model: ${result.model}`);
console.log(result.triaged.content);
console.log(result.reported.content);
