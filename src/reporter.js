// Reporter agent: turns the triaged overnight queue into a handover report.

import { triageQueue, URGENCY_LEVELS } from "./triage.js";

export function summarizeQueue(triaged) {
  const counts = {};
  for (const level of URGENCY_LEVELS) counts[level] = 0;
  for (const entry of triaged) counts[entry.urgency] += 1;
  return counts;
}

export function formatPatientLine(entry, position) {
  const reasons = entry.reasons.length ? entry.reasons.join("; ") : "no scored symptoms";
  return (
    position + ". [" + entry.urgency.toUpperCase() + "] " + entry.name +
    " (score " + entry.score + ") - " + reasons +". Next: " + entry.nextAction
  );
}

export function buildShiftReport(patients = [], options = {}) {
  const triaged = triageQueue(patients);
  const counts = summarizeQueue(triaged);
  const when = options.date ? " - " + options.date : "";
  const lines = [];
  lines.push("Night Desk shift report" + when);
  lines.push("Patients: " + triaged.length);
  lines.push(
    "Emergency: " + counts.emergency +
    " | Urgent: " + counts.urgent +
    " | Routine: " + counts.routine +
    " | Self-care: " + counts["self-care"]
  );
  lines.push("");
  if (!triaged.length) {
    lines.push("No patients tonight. The desk is quiet.");
  } else {
    triaged.forEach((entry, index) => lines.push(formatPatientLine(entry, index + 1)));
  }
  lines.push("");
  lines.push("Note: Night Desk supports, and never replaces, clinical judgement.");
  return lines.join("\n");
}
