# Night Desk — instructions for Tirion

WeMakeDevs Night Shift entry (Dec 17–23, 2026). Overnight clinic-admin
agent team: triage agent + reporter agent, run on Omega, built with Tirion,
checked by SonarQube Cloud (org `rivboy`, project `Rivboy_night-desk`).

## Hard rules
- Free local model only (`ollama:qwen2.5:3b` or `echo`). Never add a paid
  provider, API key, or Forge/LLM billing. `src/model-guard.js` enforces this.
- Urgency is decided by deterministic rules in `src/triage.js`, never by the
  model. The model explains and drafts; tools hold the facts.
- Draft replies are never sent automatically — human approval first.
- No secrets in the repo. Logs/checkpoints stay out of git (see .gitignore).
- Do not fake the 6-hour run, Omega log, or Sonar gate. Honest status only.

## Workflow
- `npm test` (node --test, no install needed for logic tests) and
  `npm run demo` must pass before any commit.
- Small change on a branch → check SonarQube report → fix → merge; gate on
  `main` must stay passing and must not be weakened.
- Checkpoint/resume (`src/runner.js`, `src/long-run.js`) is the
  pull-the-plug story: kill mid-pass, restart, processed IDs are skipped.
