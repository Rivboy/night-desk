# Night Desk demo script — Night Shift, ≤3:00

Voiceover + soft music + subtitles. Verify sound before sending.
Record terminal at large font; keep Sonar/Tirion screens readable.

## 0:00–0:25 — The chore
Screen: morning report (`logs/morning-report.md` or `npm run demo`).
VO: "Every night, clinic requests pile up — bookings, fevers, and the odd
emergency. Night Desk is a two-agent team that triages them while the
clinic sleeps, and leaves this report for the morning. Urgent first,
draft replies ready, nothing sent without a human approving it."

## 0:25–0:55 — Built with Tirion, checked by SonarQube
Screen: Tirion session in this repo making/confirming a small change,
then SonarQube Cloud project page.
VO: "I built it with Tirion, connected to SonarQube Cloud. Here's the
quality gate on main — passed. Urgency itself is decided by plain safety
rules, not by the small local model, so an emergency can't be talked down."
Show: gate Passed, commit SHA next to it.

## 0:55–1:35 — Two agents on Omega, free local model
Screen: `NIGHT_MODEL=ollama:qwen2.5:3b` run; triage-agent then
reporter-agent lines in the log.
VO: "Both agents run on Omega with a free local model — no paid API.
The triage agent calls the safety-rules tool; the reporter writes the
morning report from those facts."

## 1:35–2:35 — Pull-the-plug (longest part — this is the brief)
Screen: start a pass, kill it mid-job (Ctrl+C / kill), show checkpoint
file with completed IDs, restart with the same run ID.
VO: "Now the test that matters. I kill it mid-pass. The checkpoint shows
what's already done. Restart — it resumes from the next request, it does
not start over, and nothing is processed twice. Here's the log line where
it picks up."
Point at: last completed step, next step running, no duplicate IDs.

## 2:35–3:00 — Six hours + morning report
Screen: 6-hour log timestamps (start/end, pass IDs), then morning report
held long enough to read.
VO: "It ran unattended for six hours, a pass every fifteen minutes.
This is the report I'd actually want to open: urgent first, drafts ready
for approval. Night Desk — the clinic's night shift, handled."

## Before recording
- [ ] Real Omega run log exists (not the fake-sdk test)
- [ ] Real ≥6h log with start/end timestamps (start by Dec 20)
- [ ] Sonar gate passing on main, SHA visible
- [ ] Pull-the-plug rehearsed once off-camera
- [ ] No secrets/private checkpoints on screen
