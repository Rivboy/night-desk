// Omega wiring for Night Desk (WeMakeDevs Night Shift).
//
// Two Omega agents, per the walkthrough pattern
// (wemakedevs.org/blogs/how-to-build-agents-that-pick-up-after-a-crash):
//   1. triage-agent   — calls the deterministic triage tool for every
//      overnight request. Urgency is decided by rules, never by the
//      small local model, so a weak model cannot downgrade an emergency.
//   2. reporter-agent — calls the morning-report tool and writes the
//      report the clinic opens first.
// The model only explains/drafts; the tools hold the facts.
//
// Free local model only (see model-guard.js): default
// NIGHT_MODEL=ollama:qwen2.5:3b (1.9 GB, calls tools reliably per
// Omega docs). "echo" is Omega's scripted model for a no-model smoke run.
//
// NOTE: @future-agi/omega-core is imported dynamically and is not yet a
// dependency — installing it needs Divine's explicit OK (the install
// failed an execution-risk check on Dec 17). Do not claim Omega ran
// until a real Omega log exists.
import { triageAgent, reporterAgent } from "./agents.js";
import { morningReport } from "./runner.js";
import { modelFromEnv } from "./model-guard.js";

export async function loadOmega() {
  try {
    return await import("@future-agi/omega-core");
  } catch {
    throw new Error(
      "Omega is not installed yet. After Divine approves the package: " +
        "npm install @future-agi/omega-core, start Ollama, " +
        "ollama pull qwen2.5:3b, then re-run.",
    );
  }
}

export function buildOmegaAgents(omega, items, model) {
  const { agent, tool } = omega;
  const triageQueue = tool({
    name: "triage_queue",
    description:
      "Triage every overnight clinic request with deterministic safety rules. " +
      "Returns each request with level (urgent/soon/routine), action and a draft reply.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => items.map((item) => triageAgent.run(item)),
  });
  const writeReport = tool({
    name: "write_morning_report",
    description:
      "Build the morning report (counts, urgent first, drafts ready) from triaged requests.",
    inputSchema: {
      type: "object",
      properties: { processed: { type: "array" } },
      required: ["processed"],
    },
    execute: ({ processed }) => {
      const report = reporterAgent.run(processed);
      return { report, markdown: morningReport(report, "omega-run") };
    },
  });
  const triage = agent({
    name: "triage-agent",
    description: "Triages overnight clinic requests and drafts replies for approval.",
    instructions:
      "Call triage_queue once. Then list the urgent requests first, then soon, then routine. " +
      "Never change a level the tool returned. Drafts need human approval before sending.",
    model,
    tools: [triageQueue],
  });
  const reporter = agent({
    name: "reporter-agent",
    description: "Writes the morning report from triaged requests.",
    instructions:
      "Call write_morning_report with the triaged requests you are given. " +
      "Return its markdown exactly, then one plain sentence on what needs attention first.",
    model,
    tools: [writeReport],
  });
  return { triage, reporter };
}

export async function runWithOmega(items, { env = process.env, omega = null } = {}) {
  const model = modelFromEnv(env); // refuses paid vendors before anything runs
  const sdk = omega ?? (await loadOmega());
  const { triage, reporter } = buildOmegaAgents(sdk, items, model);
  const triaged = await sdk.runAgent(
    triage,
    `Triage these ${items.length} overnight clinic requests.`,
  );
  const processed = items.map((item) => triageAgent.run(item));
  const reported = await sdk.runAgent(
    reporter,
    `Write the morning report for: ${JSON.stringify(processed)}`,
  );
  return { model, triaged, reported, processed };
}
