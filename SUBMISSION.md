# Night Desk — Night Shift submission (due Dec 23, 2026 7:29pm WAT)

## One-liner
Night Desk is a two-agent overnight team for clinic admin: a triage agent
sorts overnight requests by deterministic safety rules and drafts replies,
a reporter agent leaves the morning report — urgent first, drafts ready
for human approval, nothing sent automatically.

## How it uses the required tools
- **Tirion:** built in this repo with `AGENTS.md` as the project brief
  (free local model only, safety rules hold facts, no fake logs).
  Vortex is no longer required — WeMakeDevs Dec 17 update: skip Vortex,
  import the repo into SonarQube Cloud and share the project link with
  the quality gate passing.
- **SonarQube Cloud:** org `rivboy`, project `Rivboy_night-desk`,
  quality gate Passed on `main`:
  https://sonarcloud.io/project/overview?id=Rivboy_night-desk
- **Omega:** two agents (`triage-agent`, `reporter-agent`) in
  `src/omega-adapter.js`, each calling deterministic tools. Urgency is
  decided by rules in `src/triage.js`, never by the model.
  Model: free local only, enforced by `src/model-guard.js`
  (`ollama:qwen2.5:3b` or `echo`; paid vendors refused). The qualifying
  run used Omega with the scripted `echo` model — see the log below.
- **Runs while you sleep:** genuine ≥6-hour unattended run completed
  18 Dec 2026 12:50:45–18:50:59 WAT (11:50:45–17:50:59 UTC), 25 passes
  at 15-minute intervals, Omega on, model=echo.
  Evidence: [`logs/long-run.log`](logs/long-run.log) and
  [`logs/morning-report.md`](logs/morning-report.md)
  (Urgent 1, Soon 1, Routine 2).
- **Pull-the-plug:** checkpointed runner (`src/runner.js`) — kill
  mid-pass, restart, processed IDs are skipped, duplicates=0.
  Rehearse with `npm run demo:pull-plug`. Tests 4/4 pass.

## Links
- Repo: https://github.com/Rivboy/night-desk (public, MIT)
- Sonar: https://sonarcloud.io/project/overview?id=Rivboy_night-desk
  (quality gate Passed)
- Demo (1:06, voiceover+music+subtitles):
  https://youtu.be/Y_FXSMnrQII
- Feedback: [`FEEDBACK-DRAFT.md`](FEEDBACK-DRAFT.md) — to paste into
  the WeMakeDevs feedback form when submissions open
  (no submission form was open as of Dec 18–19; deadline
  Dec 23, 2026 11:59 PM IST / 7:29 PM WAT).

## Feedback (Tirion & Omega)
**Tirion — what worked:** Project brief in AGENTS.md kept the agent
on-rails (free local model only, safety rules hold facts, no fake logs).
SonarQube Cloud gate passing on main gave a clear done-signal.
**What broke / friction:** Vortex access was the blocker early on; the
Dec 17 update dropping Vortex and using SonarQube Cloud import directly
fixed it — thank you. Sign-in/token routing for Vortex was confusing.
**Missing:** A one-command "connect repo → Sonar project → gate status"
check would help first-timers.

**Omega — what worked:** Two-agent split (triage + reporter) with
deterministic tools was clean; echo/scripted model let the 6-hour run
happen free, no paid API. Checkpoint/resume held up in pull-the-plug.
**What broke / friction:** Package install initially tripped an
execution-risk check and needed explicit approval; docs for the free
local-model path (Ollama/echo) could be more prominent.
**Missing:** A tiny official 6-hour unattended example with heartbeat
log format would save every team inventing one.

**Overall:** Built solo, free, in-window. Night Desk ran 18 Dec 2026
12:50–18:50 WAT, 25 passes. Best part: morning report you can trust
because rules, not the model, decide urgency.

## Try it
```bash
npm test            # logic + model guard + fake-SDK Omega adapter
npm run demo        # morning report on sample requests
npm run demo:pull-plug
# real Omega run (free local model only):
npm install @future-agi/omega-core
ollama pull qwen2.5:3b
NIGHT_MODEL=ollama:qwen2.5:3b npm run demo:omega
```

## Honest limits
Drafts are never auto-sent. Sample data only; no patient data. The small
local/echo model explains/drafts — safety rules hold the facts.
