// >=6h unattended run harness: checkpoint to disk, heartbeat log line each
// pass, resume after kill (pull-the-plug). Usage:
//   node src/long-run.js [hours]   (default 6; use small value to smoke-test)
// Pass interval: NIGHT_INTERVAL_SECONDS (default 900 = 15 min, as in the
// demo script; set small, e.g. 2, only for smoke tests).
// Real qualification run must start by Dec 20 and log must be genuine.
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from "node:fs";
import { runPass, morningReport } from "./runner.js";
const hours = Number(process.argv[2] ?? 6);
const intervalMs = Math.max(1, Number(process.env.NIGHT_INTERVAL_SECONDS ?? 900)) * 1000;
const dir = new URL("../logs/", import.meta.url); mkdirSync(dir, { recursive: true });
const ckptPath = new URL("checkpoint.json", dir), logPath = new URL("long-run.log", dir);
let checkpoint = existsSync(ckptPath) ? JSON.parse(readFileSync(ckptPath)) : { doneIds: [], processed: [] };
const items = JSON.parse(readFileSync(new URL("../data/sample-requests.json", import.meta.url)));
const end = Date.now() + hours * 3600_000;
const log = (m) => { const line = `${new Date().toISOString()} ${m}\n`; appendFileSync(logPath, line); console.log(line.trim()); };
log(`start hours=${hours} interval_s=${intervalMs / 1000} resumed_done=${checkpoint.doneIds.length}`);
while (Date.now() < end) {
  const { report } = runPass(items, checkpoint);
  writeFileSync(ckptPath, JSON.stringify(checkpoint, null, 2));
  log(`heartbeat done=${checkpoint.doneIds.length} urgent=${report.counts.urgent}`);
  await new Promise(r => setTimeout(r, Math.min(intervalMs, Math.max(0, end - Date.now()))));
}
const { report } = runPass(items, checkpoint);
writeFileSync(new URL("morning-report.md", dir), morningReport(report, "long-run"));
log("finished morning-report.md written");
