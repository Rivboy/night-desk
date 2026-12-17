import test from "node:test";
import assert from "node:assert/strict";
import { triagePatient, triageQueue } from "../src/triage.js";
import { buildShiftReport, summarizeQueue } from "../src/reporter.js";

test("red-flag symptoms escalate to emergency", () => {
  const result = triagePatient({ name: "Bello", symptoms: ["chest pain"], painLevel: 8 });
  assert.equal(result.urgency, "emergency");
  assert.match(result.nextAction, /emergency services/i);
});

test("mild symptoms are self-care", () => {
  const result = triagePatient({ name: "Ada", symptoms: ["mild cold"], painLevel: 1 });
  assert.equal(result.urgency, "self-care");
});

test("fever with vomiting is urgent", () => {
  const result = triagePatient({
    name: "Chinwe",
    symptoms: ["fever", "vomiting"],
    painLevel: 5,
    temperatureC: 38.6,
  });
  assert.equal(result.urgency, "urgent");
});

test("queue is sorted by urgency score", () => {
  const queue = triageQueue([
    { name: "Ada", symptoms: ["mild cold"] },
    { name: "Bello", symptoms: ["trouble breathing"] },
    { name: "Dapo", symptoms: ["sprain"], painLevel: 6 },
  ]);
  assert.deepEqual(queue.map((p) => p.name), ["Bello", "Dapo", "Ada"]);
});

test("shift report counts and lists patients", () => {
  const report = buildShiftReport(
    [
      { name: "Bello", symptoms: ["chest pain"] },
      { name: "Ada", symptoms: ["mild cold"] },
    ],
    { date: "2026-12-17" }
  );
  assert.match(report, /Night Desk shift report - 2026-12-17/);
  assert.match(report, /Emergency: 1/);
  assert.match(report, /Self-care: 1/);
  assert.ok(report.indexOf("Bello") < report.indexOf("Ada"));
});

test("empty queue reports a quiet desk", () => {
  assert.match(buildShiftReport([]), /quiet/);
  assert.deepEqual(summarizeQueue([]), {
    emergency: 0,
    urgent: 0,
    routine: 0,
    "self-care": 0,
  });
});
