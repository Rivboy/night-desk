# Night Desk — files still to add to Rivboy/night-desk

Checked Thu 17 Dec 2026, ~07:04 WAT.

GitHub repo is live with a simplified 6-file version (README.md, package.json,
src/triage.js, src/reporter.js, src/index.js, test/night-desk.test.js).
The fuller local build is in `~/workspace/hackathons/night-shift-night-desk/`
(tests 2/2 pass; Forge Clinic Handover tests 3/3 pass, re-verified this morning).

Upload-ready copies are in `files/` next to this manifest, same paths as the repo.

## Add (not on GitHub yet)
- LICENSE
- sonar-project.properties  (org rivboy, needed for SonarQube gate)
- .gitignore
- data/sample-requests.json
- src/agents.js
- src/runner.js  (checkpoint / pull-the-plug resume)
- src/long-run.js  (>=6h unattended-run harness, smoke-tested only)
- src/omega-adapter.js  (honest stub — throws until Omega is wired; do not claim Omega done)
- src/demo.js

## Replace with local versions (GitHub copies are simplified/divergent)
- README.md
- package.json
- src/triage.js
- test/night-desk.test.js

Note: GitHub-only src/reporter.js and src/index.js can stay or be removed once
the local files land; local demo entry is src/demo.js.

## After upload, in order (warn Divine before any card)
1. SonarCloud: import Rivboy/night-desk in org rivboy, confirm quality gate on main.
2. Tirion sign-in + connect to that Sonar project; free local model only, no paid model without his word.
3. Forge: Divine creates Atlassian API token securely (never in chat) → forge login → site provision (free) → register → deploy → test Sharing install link. No Forge LLM (billed).
4. Real >=6h Omega run must start by Dec 20; demo <=3 min with pull-the-plug; feedback form. Night Shift due Dec 23, 7:29pm WAT. Atlassian due Dec 22, 9:00pm WAT.
