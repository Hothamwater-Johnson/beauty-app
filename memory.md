# Project Memory

Use this file to record durable project decisions so future work remains consistent.

## Entry format

### YYYY-MM-DD — Decision title

- **Decision:** What was decided.
- **Rationale:** Why this option was chosen.
- **Impact:** What this decision affects.
- **Status:** Proposed, accepted, superseded, or reversed.

## Decisions

### 2026-07-11 — Project planning and session records

- **Decision:** `PLAN.md` is the durable source of truth for application planning. Project-specific operating instructions live in `AGENTS.md`. When the user says “close out session,” create a detailed, dated report under `session-reports/` and reconcile the plan, memory, and qualifying error log.
- **Rationale:** Future sessions need consistent scope, sequencing, decisions, and handoffs without duplicating the full plan across prompts or relying on conversation history.
- **Impact:** All future planning and implementation work must consult `PLAN.md` and `memory.md`; session reports are created only on explicit closeout.
- **Status:** Accepted.

### 2026-07-11 — Initial MVP scope

- **Decision:** The first web MVP uses the working name Beauty Match, includes foundation matching, and guarantees foundation, concealer, blush, mascara, and lip recommendations from a manually curated catalog of approximately 100–200 products. It launches with Everyday and Night Out looks. Camera analysis, accounts, backend services, analytics, feed automation, native wrappers, and additional looks are deferred.
- **Rationale:** A narrow end-to-end experience tests recommendation quality and user trust before automation or distribution work expands cost and complexity.
- **Impact:** Phase 1 and later work must not introduce excluded features without an explicit scope change. Final naming and domain purchase remain open business tasks, not implementation blockers.
- **Status:** Accepted.

### 2026-07-11 — Foundation starter set

- **Decision:** The starter catalog targets 12 core lines: Fenty Pro Filt'r Soft Matte, MAC Studio Fix Fluid, Estée Lauder Double Wear, NARS Light Reflecting, Haus Labs Triclone, L'Oréal True Match, Maybelline Fit Me Matte + Poreless, Lancôme Teint Idole Ultra Wear, Clinique Even Better Clinical Serum, Rare Beauty Liquid Touch, about-face The Performer, and Make Up For Ever HD Skin. Kosas Revealer, Covergirl TruBlend Matte Made, and NYX Can't Stop Won't Stop are conditional backups.
- **Rationale:** The set spans drugstore through prestige pricing and documents broad depth and undertone coverage, including olive and very-deep candidates. Twelve lines keep manual shade curation bounded.
- **Impact:** Phase 2 manually verifies and enumerates individual shades. Merchant/feed eligibility is not assumed; unavailable or discontinued lines must be replaced from the backup list only after rechecking current availability.
- **Status:** Accepted.

### 2026-07-11 — Profile and preference rules

- **Decision:** Vein, jewelry, and white/cream undertone answers have weight 2; sun response has weight 1; explicit olive identification overrides voting; a top-score tie returns neutral; and a user override is final. Shade matching requires compatible undertone and depth within one step. Sensitive users and enabled claim filters exclude unknown status. Category-relative price tiers and maximum price are hard filters; preferred merchant is ranking-only.
- **Rationale:** These deterministic rules favor user control and prevent recommendations from violating safety- or ethics-related preferences.
- **Impact:** Domain contracts must represent unknown claims and tag provenance. Recommendation tests must cover ties, olive handling, overrides, adjacent depth, and every hard-filter failure mode.
- **Status:** Accepted.

### 2026-07-11 — Web application stack

- **Decision:** Use React with TypeScript and Vite, npm, Vitest, React Testing Library, Playwright, Zod, and CSS custom properties with component-scoped CSS. Capacitor remains the later native wrapper behind platform adapters.
- **Rationale:** React scored highest in the Phase 0 weighted comparison because testing maturity, accessibility-library support, and ecosystem stability outweigh Preact's runtime-size advantage for this image- and catalog-heavy application.
- **Impact:** Phase 1 can scaffold without further framework or tool selection. Preact is only reconsidered if a measured production build demonstrates a material framework-size problem.
- **Status:** Accepted.

### 2026-07-11 — Phase 1 application boundaries

- **Decision:** Use hash-based React routing for static-host and future Capacitor compatibility. Establish framework-independent domain contracts, a versioned Zod catalog envelope, typed asynchronous storage and outbound-link ports, and web adapter skeletons that remain intentionally inactive until their owning phases.
- **Rationale:** Stable boundaries let later profile, preference, catalog, and recommendation work evolve independently while avoiding server rewrite requirements or premature browser and native behavior.
- **Impact:** UI code may depend on domain contracts, but domain modules cannot import React, browser APIs, delivery adapters, networking, or Capacitor. Phase 2 populates the catalog; Phases 3 and 4 activate storage; Phase 6 activates merchant navigation.
- **Status:** Accepted.

### 2026-07-11 — Accessible Phase 2 foundation set

- **Decision:** Retain MAC Studio Fix Fluid, NARS Light Reflecting, L'Oréal True Match, and Maybelline Fit Me Matte + Poreless. Replace the eight automation-blocked core lines with MAC Studio Radiance Serum-Powered, MAC Studio Radiance Face and Body, MAC Studio Fix Powder Plus, NARS Natural Matte Longwear, NARS Natural Radiant Longwear, L'Oréal Infallible Fresh Wear, Maybelline Super Stay Lumi-Matte, and e.l.f. Soft Glam Satin.
- **Rationale:** These official storefronts provide repeatable, accessible first-party product and shade evidence. Public APIs were either too sparse for shade coverage or materially stale, and inaccessible lines could not be curated without fabricating data.
- **Impact:** Phase 2 coverage validation and curation target these twelve lines. The replaced lines may be reconsidered after approved merchant feeds provide verifiable records; they are not silently substituted back into v1.
- **Status:** Accepted.

### 2026-07-11 — Phase 2 draft catalog sourcing

- **Decision:** Populate the first 120-product artifact with twelve first-party foundation records, current first-party supplemental concealers, and public Makeup API records for discovery in the remaining guaranteed categories. Imported claims remain unknown unless explicitly tagged, and regeneration is reproducible through `npm run populate:catalog`.
- **Rationale:** This produces a schema-valid working catalog while preserving provenance and avoiding invented claims. Public discovery data is weaker and older than first-party evidence, so it does not satisfy the final manual-review gate by itself.
- **Impact:** Phase 2 remains in progress until every foundation shade is transcribed from its own brand and the required manual evidence sample is reviewed. The 120-product count and automated profile coverage may pass before that human gate is complete.
- **Status:** Accepted.
