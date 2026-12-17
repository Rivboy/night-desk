# Night Desk (WeMakeDevs Night Shift, Dec 17-23 2026)
Overnight agent team for clinic admin: triage agent sorts booking/request
items and drafts replies; reporter agent writes the morning report.
Deadline Dec 23, 2026 7:29pm WAT. Repo: github.com/Rivboy/night-desk
SonarQube Cloud: org `rivboy`, project `Rivboy_night-desk` — gate Passed
on main (Dec 17).

## Run locally
`npm test`, `npm run demo`, `npm run demo:pull-plug` (Node >=22.18, no dependencies, no paid model).

## Omega run (free local model only)
Two Omega agents (`src/omega-adapter.js`): triage-agent and
reporter-agent, each calling deterministic tools — urgency is decided by
rules in `src/triage.js`, never by the model. `src/model-guard.js`
refuses any paid vendor; only `ollama:<model>`, `lmstudio:<model>` or
Omega's scripted `echo` may run.

```bash
# after the package is approved/installed:
npm install @future-agi/omega-core
ollama pull qwen2.5:3b
NIGHT_MODEL=ollama:qwen2.5:3b npm run demo:omega
```

## Status (Dec 17) — not yet qualified, honestly
Done: public repo in-window, Sonar gate passing on main, checkpoint/
pull-the-plug resume tested, Omega adapter + model guard tested with a
fake SDK, demo script (`DEMO-SCRIPT.md`), Tirion instructions (`AGENTS.md`).
Still required: Tirion session connected to the Sonar project
(`/config vortex`, Divine signs in), real Omega run with local model,
>=6h unattended run with real log (start by Dec 20), demo <=3min,
feedback form. The real Omega/6h logs must not be faked.
