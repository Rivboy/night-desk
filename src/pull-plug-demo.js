// Pull-the-plug rehearsal for the demo video (no Omega, no model needed).
// Simulates a crash mid-pass, then resumes from the same checkpoint and
// proves nothing is processed twice. This rehearses the mechanism; the
// submitted demo must still show the real Omega/long-run logs.
import { readFileSync } from "node:fs";
import { runPass, morningReport } from "./runner.js";

const items = JSON.parse(
  readFileSync(new URL("../data/sample-requests.json", import.meta.url), "utf8"),
);
const checkpoint = { doneIds: [], processed: [] };

console.log(`start pass items=${items.length}`);
try {
  runPass(items, checkpoint, { failAfter: 2 });
} catch (error) {
  console.log(`CRASH (simulated pull-the-plug): ${error.message}`);
}
console.log(`checkpoint doneIds=${checkpoint.doneIds.join(",")}`);
console.log("restart with same checkpoint — resuming, not starting over");
const { report } = runPass(items, checkpoint);
const ids = checkpoint.processed.map((p) => p.id);
console.log(`processed ids=${ids.join(",")} duplicates=${ids.length - new Set(ids).size}`);
console.log(morningReport(report, "pull-plug-rehearsal"));
if (new Set(ids).size !== items.length) process.exit(1);
