import { triage, draftReply } from "./triage.js";
// Two-agent team. TODO(integration): wrap these as Omega agents
// (@future-agi/omega-core) once Tirion/Omega sign-in is done; do not claim
// Omega ran until a real Omega run log exists.
export const triageAgent = { name:"triage-agent",
  run(item){ const t=triage(item); return {...item, ...t, draft:draftReply(item,t.level)}; } };
export const reporterAgent = { name:"reporter-agent",
  run(processed){ const c={urgent:0,soon:0,routine:0};
    for(const p of processed) c[p.level]++;
    return { counts:c,
      urgent: processed.filter(p=>p.level==="urgent").map(p=>`${p.id}: ${p.title}`),
      draftsReady: processed.length }; } };
