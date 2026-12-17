import test from "node:test";
import assert from "node:assert/strict";
import { triage } from "../src/triage.js";
import { runPass, morningReport } from "../src/runner.js";
import { assertFreeModel, modelFromEnv } from "../src/model-guard.js";
import { buildOmegaAgents, runWithOmega } from "../src/omega-adapter.js";

const items = [
  { id: "1", title: "Checkup" },
  { id: "2", title: "Fever" },
  { id: "3", title: "Emergency bleeding" },
];

test("triage levels", () => {
  assert.equal(triage(items[2]).level, "urgent");
  assert.equal(triage(items[1]).level, "soon");
  assert.equal(triage(items[0]).level, "routine");
});

test("pull-the-plug resume does not reprocess", () => {
  const cp = { doneIds: [], processed: [] };
  assert.throws(() => runPass(items, cp, { failAfter: 1 }), /simulated crash/);
  assert.equal(cp.doneIds.length, 1);
  const { report } = runPass(items, cp);
  assert.equal(cp.processed.length, 3);
  assert.equal(report.counts.urgent, 1);
  assert.match(morningReport(report), /Urgent: 1/);
});

test("model guard allows free local only, refuses paid vendors", () => {
  assert.equal(assertFreeModel("ollama:qwen2.5:3b"), "ollama:qwen2.5:3b");
  assert.equal(assertFreeModel("lmstudio:qwen2.5-3b"), "lmstudio:qwen2.5-3b");
  assert.equal(assertFreeModel("echo"), "echo");
  assert.equal(modelFromEnv({}), "ollama:qwen2.5:3b");
  for (const paid of ["openai:gpt-4o-mini", "anthropic:claude", "ollama:", "", "gpt-4o"]) {
    assert.throws(() => assertFreeModel(paid), /free local models only/);
  }
});

test("omega adapter builds two agents with deterministic tools (fake sdk)", async () => {
  const calls = [];
  const fakeOmega = {
    tool: (spec) => spec,
    agent: (spec) => spec,
    runAgent: async (agentSpec, input) => {
      calls.push(agentSpec.name);
      const toolResult = agentSpec.tools[0].execute(
        agentSpec.name === "reporter-agent"
          ? { processed: items.map((i) => ({ ...i, level: triage(i).level })) }
          : {},
      );
      return { content: JSON.stringify(toolResult), input };
    },
  };
  const { triage: t, reporter: r } = buildOmegaAgents(fakeOmega, items, "echo");
  assert.equal(t.tools[0].name, "triage_queue");
  assert.equal(r.tools[0].name, "write_morning_report");
  const result = await runWithOmega(items, { env: { NIGHT_MODEL: "echo" }, omega: fakeOmega });
  assert.deepEqual(calls, ["triage-agent", "reporter-agent"]);
  assert.equal(result.processed.length, 3);
  await assert.rejects(
    runWithOmega(items, { env: { NIGHT_MODEL: "openai:gpt-4o-mini" }, omega: fakeOmega }),
    /free local models only/,
  );
});
