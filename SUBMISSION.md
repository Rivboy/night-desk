# Night Desk — Night Shift submission draft (due Dec 23, 2026 7:29pm WAT)

Fill bracketed fields only with real evidence. Do not submit claims for
Omega/Tirion/6-hour run until their real logs/screens exist.

## One-liner
Night Desk is a two-agent overnight team for clinic admin: a triage agent
sorts overnight requests by deterministic safety rules and drafts replies,
a reporter agent leaves the morning report — urgent first, drafts ready
for human approval, nothing sent automatically.

## How it uses the required tools
- **Tirion:** built in this repo with `AGENTS.md` as the project brief;
  connected to SonarQube Cloud via Vortex. [screenshot/session evidence]
- **SonarQube Cloud:** org `rivboy`, project `Rivboy_night-desk`,
  quality gate Passed on `main` (Dec 17). [link + SHA at submission]
- **Omega:** two agents (`triage-agent`, `reporter-agent`) in
  `src/omega-adapter.js`, each calling deterministic tools. Urgency is
  decided by rules in `src/triage.js`, never by the model.
  Model: free local only, enforced by `src/model-guard.js`
  (`ollama:qwen2.5:3b` or `echo`; paid vendors refused). [real run log]
- **Runs while you sleep:** `src/long-run.js` checkpoint/heartbeat
  harness; ≥6h unattended run started by Dec 20. [start/end timestamps]
- **Pull-the-plug:** checkpointed runner (`src/runner.js`) — kill
  mid-pass, restart, processed IDs are skipped. Rehearse with
  `npm run demo:pull-plug`; demo video shows the real run.

## Links
- Repo: https://github.com/Rivboy/night-desk (public, MIT)
- Sonar: https://sonarcloud.io/project/overview?id=Rivboy_night-desk
- Demo (≤3:00, voiceover+music+subtitles): [YouTube link]
- Feedback form: [submitted date]

## Try it
```bash
npm test            # logic + model guard + fake-SDK Omega adapter
npm run demo        # morning report on sample requests
npm run demo:pull-plug
# real Omega run (after package approval):
npm install @future-agi/omega-core
ollama pull qwen2.5:3b
NIGHT_MODEL=ollama:qwen2.5:3b npm run demo:omega
```

## Honest limits
Drafts are never auto-sent. Sample data only; no patient data. The small
local model explains/drafts — safety rules hold the facts.
