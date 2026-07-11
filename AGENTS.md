# Project Instructions

These instructions apply to all work in this repository in addition to the global engineering guidance.

## Sources of truth

- Read `PLAN.md` and `memory.md` before planning or implementing application work.
- Use `PLAN.md` for approved scope, architecture boundaries, phase order, gates, acceptance criteria, and risks.
- Use `memory.md` for durable accepted decisions and their rationale.
- Use `errors.md` only for errors that take more than two attempts to resolve.
- Resolve conflicts by following the most recently accepted entry in `memory.md`, then reconcile `PLAN.md` during the same task.

## Planning and implementation

- Determine the current phase from repository evidence; do not assume checklist progress.
- Plan the smallest dependency-aware slice that advances the current phase gate.
- Include a verification method for every implementation step.
- Do not add features outside the approved v1 scope without explicit user approval.
- Record accepted decisions that affect scope, architecture, dependencies, data contracts, recommendation rules, privacy, affiliate handling, or release strategy in `memory.md`.

## Session closeout

When the user says **“close out session”**:

1. Inspect the final repository status and relevant diffs.
2. Run the narrowest relevant verification that remains practical; never claim unrun checks.
3. Reconcile `PLAN.md`, `memory.md`, and `errors.md` with work completed during the session.
4. Create `session-reports/YYYY-MM-DD-HHMM-session-report.md`, using local repository time. If that name already exists, add a short unique suffix.
5. Include:
   - session objective and outcome;
   - decisions made and assumptions used;
   - files created, changed, or removed and why;
   - implementation details that future work depends on;
   - verification commands and results;
   - errors requiring more than two attempts, with a reference to `errors.md`;
   - current phase and gate status;
   - unfinished work, blockers, risks, and the recommended next action;
   - exact repository status, including uncommitted changes.
6. Give the user a concise closeout summary with a link to the report.

Do not create a session report unless the user explicitly asks to close out the session.
