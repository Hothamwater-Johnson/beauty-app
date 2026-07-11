# Beauty Match

Beauty Match is a questionnaire-driven makeup recommendation app. It will combine an editable beauty profile, a selected look, and persistent preferences to produce curated, explainable product recommendations.

## Project status

Phases 0 and 1 are complete. Phase 2 has a schema-valid 120-product draft catalog and automated coverage checks. Full shade transcription and manual evidence review remain before the Phase 2 gate can close.

## Development

Use Node.js 22 and npm.

```text
npm install
npm run dev
```

Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test:run`, `npm run validate:catalog`, `npm run test:e2e`, and `npm run build` for the complete quality suite. `npm run populate:catalog` regenerates the draft catalog from the curated foundation source list and public discovery dataset; it requires network access.

## Project records

- [`memory.md`](memory.md) records durable project decisions and their rationale.
- [`errors.md`](errors.md) records errors that require more than two attempts to resolve.
- [`PLAN.md`](PLAN.md) is the source of truth for scope, architecture, phases, and acceptance criteria.
- [`preplanning/bapp`](preplanning/bapp) contains the original product, data, questionnaire, recommendation, affiliate, and roadmap research.
