// >=6h unattended run harness: checkpoint to disk, heartbeat log line each
// pass, resume after kill (pull-the-plug). Usage:
//   node src/long-run.js [hours]   (default 6; use small value to smoke-test)
// Pass interval: NIGHT_INTERVAL_SECONDS (default 900 = 15 min, as in the
// demo script; set small, e.g. 2, only for smoke tests).
// NIGHT_PASS_ONCE=1: do exactly one pass and exit, tracking the run window
// in logs/run-state.json. A scheduler firing this every 15 min is the
// surviving unattended run — no long-lived process to die silently (the
// Dec 17 detached runs both died; see archived logs). First call starts
// the window, a call at/after endsAt writes the morning report, logs
// "finished" and prints FINISHED; later calls print ALREADY_FINISHED and
// append nothing.
// Real qualification run must start by Dec 20 and log must be genuine.
import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from "node:fs";
import { runPass, morningReport } from "./runner.js";
import { runWithOmega } from "./omega-adapter.js";
// Qualification run: NIGHT_USE_OMEGA=1 makes every pass go through the
// two Omega agents (free local model / echo only, see model-guard.js).
// Without it this is only the checkpoint harness — do not present that
// log as an Omega run. If Omega is not installed the run fails loudly
// instead of faking heartbeats.
const useOmega = process.env.NIGHT_USE_OMEGA === "1";
const passOnce = process.env.NIGHT_PASS_ONCE === "1";
const hours = Number(process.argv[2] ?? 6);
const intervalMs = Math.max(1, Number(process.env.NIGHT_INTERVAL_SECONDS ?? 900)) * 1000;
const dir = new URL("../logs/", import.meta.url); mkdirSync(dir, { recursive: true });
const ckptPath = new URL("checkpoint.json", dir), logPath = new URL("long-run.log", dir);
const statePath = new URL("run-state.json", dir);
let checkpoint = existsSync(ckptPath) ? JSON.parse(readFileSync(ckptPath)) : { doneIds: [], processed: [] };
const items = JSON.parse(readFileSync(new URL("../data/sample-requests.json", import.meta.url)));
const log = (m) => { const line = `${new Date().toISOString()} ${m}\n`; appendFileSync(logPath, line); console.log(line.trim()); };

async function onePass() {
  let omegaNote = "omega=off";
  if (useOmega) {
    const { model } = await runWithOmega(items); // throws loudly if Omega/model unavailable
    omegaNote = `omega=on model=${model}`;
  }
  const { report } = runPass(items, checkpoint);
  writeFileSync(ckptPath, JSON.stringify(checkpoint, null, 2));
  return { report, omegaNote };
}

if (passOnce) {
  let state = existsSync(statePath) ? JSON.parse(readFileSync(statePath)) : null;
  if (state?.finishedAt) { console.log("ALREADY_FINISHED"); process.exit(0); }
  if (!state) {
    const now = Date.now();
    state = { startedAt: new Date(now).toISOString(), endsAt: new Date(now + hours * 3600_000).toISOString(), passes: 0, finishedAt: null };
    log(`start hours=${hours} interval_s=${intervalMs / 1000} resumed_done=${checkpoint.doneIds.length} mode=scheduled-pass omega=${useOmega ? "on" : "off"}`);
  }
  const { report, omegaNote } = await onePass();
  state.passes += 1;
  log(`heartbeat pass=${state.passes} done=${checkpoint.doneIds.length} urgent=${report.counts.urgent} ${omegaNote}`);
  if (Date.now() >= Date.parse(state.endsAt)) {
    writeFileSync(new URL("morning-report.md", dir), morningReport(report, "long-run"));
    state.finishedAt = new Date().toISOString();
    log(`finished passes=${state.passes} morning-report.md written`);
    writeFileSync(statePath, JSON.stringify(state, null, 2));
    console.log("FINISHED");
  } else {
    writeFileSync(statePath, JSON.stringify(state, null, 2));
    console.log(`RUNNING endsAt=${state.endsAt} passes=${state.passes}`);
  }
} else {
  const end = Date.now() + hours * 3600_000;
  log(`start hours=${hours} interval_s=${intervalMs / 1000} resumed_done=${checkpoint.doneIds.length} omega=${useOmega ? "on" : "off"}`);
  let report;
  while (Date.now() < end) {
    const pass = await onePass();
    report = pass.report;
    log(`heartbeat done=${checkpoint.doneIds.length} urgent=${report.counts.urgent} ${pass.omegaNote}`);
    await new Promise(r => setTimeout(r, Math.min(intervalMs, Math.max(0, end - Date.now()))));
  }
  report = (await onePass()).report;
  writeFileSync(new URL("morning-report.md", dir), morningReport(report, "long-run"));
  log("finished morning-report.md written");
}
