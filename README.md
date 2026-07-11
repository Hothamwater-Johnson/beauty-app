# Beauty Match

Beauty Match is a questionnaire-driven makeup recommendation app. It will combine an editable beauty profile, a selected look, and persistent preferences to produce curated, explainable product recommendations.

## Project status

Phase 0 product and architecture decisions are complete. Phase 1 establishes the React, TypeScript, and Vite application shell, domain contracts, validation boundary, and quality checks.

## Development

Use Node.js 22 and npm.

```text
npm install
npm run dev
```

Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test:run`, `npm run validate:catalog`, `npm run test:e2e`, and `npm run build` for the complete Phase 1 verification suite.

## Project records

- [`memory.md`](memory.md) records durable project decisions and their rationale.
- [`errors.md`](errors.md) records errors that require more than two attempts to resolve.
- [`PLAN.md`](PLAN.md) is the source of truth for scope, architecture, phases, and acceptance criteria.
- [`preplanning/bapp`](preplanning/bapp) contains the original product, data, questionnaire, recommendation, affiliate, and roadmap research.
