# Night Desk — Night Shift submission pack (ready to submit)

Deadline: Dec 23, 2026 11:59 PM IST / 7:29 PM WAT.
Results date: not published on official page as of Dec 18 — judging is
3 stages (basics check → shortlist → finalists scored /100 by Sonar,
Future AGI, WeMakeDevs). No winners date announced yet.

## Checklist
- [x] Public repo, MIT, README: https://github.com/Rivboy/night-desk
- [x] SonarQube Cloud gate Passed on main:
      https://sonarcloud.io/project/overview?id=Rivboy_night-desk
      (Vortex no longer required — WeMakeDevs Dec 17 update: import repo
      into SonarQube Cloud, share project link with gate passing)
- [x] 6-hour unattended log: 18 Dec 2026 12:50:45–18:50:59 WAT,
      25 passes, Omega on, echo model — logs/long-run.log
- [x] Morning report: logs/morning-report.md (Urgent 1, Soon 1, Routine 2)
- [x] Pull-the-plug: checkpoint resume, duplicates=0, tests 4/4
- [x] Demo ≤3min: night-desk-demo.mp4 (66s, voiceover+music+subtitles,
      audio verified mean -22.7 dB, max -6.0 dB) — live:
      https://youtu.be/Y_FXSMnrQII
- [x] Feedback draft: FEEDBACK-DRAFT.md — paste into feedback form
- [ ] Submit on WeMakeDevs project page: repo + Sonar link + demo link
      + feedback (+ X/LinkedIn post links only if going for social prize)

## One-liner
Night Desk is a two-agent overnight team for clinic admin: triage sorts
requests by deterministic safety rules and drafts replies, reporter
leaves the morning report — urgent first, nothing auto-sent.

## Honest limits
Sample data only, no patient data. Echo/free local model; safety rules
hold facts. Drafts need human approval.
