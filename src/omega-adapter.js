// Omega integration point (honest stub).
// Real run requires @future-agi/omega-core installed + Divine sign-in/model
// choice (free local model to avoid paid usage). Do NOT claim Omega ran
// until a real Omega log exists. This adapter defines the contract the
// two agents will be wrapped with, so Tirion/Omega wiring is one step.
import { triageAgent, reporterAgent } from "./agents.js";
export const omegaAgents = [
  { name: triageAgent.name, description: "Triages overnight clinic requests, drafts replies for approval.", run: (item) => triageAgent.run(item) },
  { name: reporterAgent.name, description: "Writes the morning report from processed items.", run: (processed) => reporterAgent.run(processed) },
];
export async function runWithOmega(items, checkpoint) {
  throw new Error("Omega not wired yet: install @future-agi/omega-core and complete sign-in/model setup first.");
}
