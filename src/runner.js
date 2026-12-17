import { triageAgent, reporterAgent } from "./agents.js";
// Checkpointed pass runner: pull-the-plug = kill mid-pass, restart with same
// checkpoint, already-processed ids are skipped (resume, not restart-over).
export function runPass(items, checkpoint={doneIds:[],processed:[]}, {failAfter=null}={}) {
  const done=new Set(checkpoint.doneIds); let n=0;
  for (const item of items) {
    if (done.has(item.id)) continue;
    checkpoint.processed.push(triageAgent.run(item));
    checkpoint.doneIds.push(item.id); done.add(item.id); n++;
    if (failAfter!==null && n>=failAfter) throw new Error("simulated crash (pull-the-plug)");
  }
  return { checkpoint, report: reporterAgent.run(checkpoint.processed) };
}
export function morningReport(report, runId="demo") {
  return [`# Night Desk morning report (${runId})`,
    `Urgent: ${report.counts.urgent} | Soon: ${report.counts.soon} | Routine: ${report.counts.routine}`,
    `Draft replies ready for approval: ${report.draftsReady}`,
    "## Urgent first", ...(report.urgent.length?report.urgent.map(u=>`- ${u}`):["- None"])].join("\n");
}
