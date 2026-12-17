# Night Desk

overnight clinic agent team, triage+reporter

Night Desk is a small overnight clinic agent team. The **triage** agent
scores each incoming patient by urgency and recommends the next action;
the **reporter** agent turns the triaged queue into a clear shift report
for the clinician on duty.

> Night Desk supports, and never replaces, clinical judgement. Anyone
> with emergency symptoms should seek emergency care immediately.

## Run

```sh
npm test
npm run demo
```

No dependencies. Requires Node.js 18 or newer.

## How it works

1. `src/triage.js` — `triagePatient(patient)` returns an urgency level
   (`emergency`, `urgent`, `routine`, or `self-care`), a numeric score,
   the reasons behind it, and a recommended next action. Red-flag
   symptoms (for example chest pain or trouble breathing) always
   escalate to `emergency`.
2. `src/reporter.js` — `buildShiftReport(patients)` triages the whole
   queue, sorts it by urgency, and renders a plain-text handover report
   with counts per urgency level.
3. `src/index.js` — a demo night shift with sample patients. Run it
   with `npm run demo`.

## Layout

```
src/triage.js     triage agent: urgency scoring and next actions
src/reporter.js   reporter agent: sorted queue and shift report
src/index.js      demo entry point
test/             node:test suite (npm test)
```
