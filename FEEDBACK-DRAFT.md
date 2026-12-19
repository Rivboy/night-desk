# Night Shift feedback draft — Tirion & Omega

**Tirion — what worked:** Project brief in AGENTS.md kept the agent on-rails
(free local model only, safety rules hold facts, no fake logs). SonarQube
Cloud gate passing on main gave a clear done-signal.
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
**Missing:** A tiny official 6-hour unattended example with heartbeat log
format would save every team inventing one.

**Overall:** Built solo, free, in-window. Night Desk ran 18 Dec 2026
12:50–18:50 WAT, 25 passes. Best part: morning report you can trust
because rules, not the model, decide urgency.
