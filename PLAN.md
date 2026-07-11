# Beauty Match Implementation Plan

This is the source of truth for planning and sequencing the Beauty App. Consult it before creating or revising an implementation plan. Update it when an accepted decision changes scope, architecture, sequencing, acceptance criteria, or a phase gate.

## Product objective

Build a questionnaire-driven makeup recommendation app that creates an editable beauty profile, combines it with a selected look and persistent preferences, and returns curated, explainable product recommendations with affiliate purchase links.

The v1 product does not use a camera, require an account, collect email, operate a backend, sell products, or store profiles remotely.

## Approved MVP direction

- Use questionnaire-only profiling.
- Include foundation matching for the 12 approved core foundation lines.
- Begin with approximately 100–200 manually curated products.
- Launch with the foundational profile quiz plus Everyday and Night Out looks.
- Treat vegan, cruelty-free, fragrance-free, price, and brand preferences as hard filters.
- Return up to three explainable recommendations per category, including a budget pick when available.
- Launch and validate the web app before building the automated feed pipeline or native wrappers.
- Wrap the validated web app with Capacitor for iOS and Android.

## Approved technical stack

| Area | Choice | Purpose |
|---|---|---|
| Language | TypeScript | Strict product, profile, intent, and recommendation contracts |
| UI | React | Stable component model and the strongest testing and accessibility-library ecosystem |
| Build | Vite | Development and production builds |
| Unit tests | Vitest | Recommendation, scoring, storage, and catalog tests |
| Component tests | React Testing Library | User-visible component behavior |
| End-to-end tests | Playwright | Critical quiz-to-recommendation journeys |
| Data validation | Zod | Runtime validation for catalog, intent, and stored data |
| Styling | CSS custom properties and component-scoped CSS | Small, accessible design system |
| Package manager | npm | Lowest-friction default included with Node.js |
| Native wrapper | Capacitor | iOS and Android distribution |
| Device storage | Storage adapter using Capacitor Preferences or web `localStorage` | Versioned on-device profile and preferences |
| Hosting | Static hosting | Public web app and versioned catalog files |

### Framework decision matrix

Scores use a 1–5 scale. Weighted totals are out of 5.

| Criterion | Weight | Vanilla TypeScript | Preact | React |
|---|---:|---:|---:|---:|
| Runtime and bundle efficiency | 20% | 5 | 4 | 2 |
| Accessible UI support | 15% | 3 | 4 | 5 |
| Testing maturity | 20% | 3 | 4 | 5 |
| Capacitor compatibility | 15% | 5 | 5 | 5 |
| Ecosystem and maintenance risk | 20% | 3 | 3 | 5 |
| Solo-builder complexity | 10% | 2 | 4 | 4 |
| **Weighted total** | **100%** | **3.60** | **3.95** | **4.30** |

React is selected because this app has several stateful, multi-step flows and benefits more from mature testing and accessibility tooling than from Preact's smaller runtime. Product images and the catalog will dominate transfer size, so the framework-size difference is not the primary performance constraint. Vanilla TypeScript would minimize dependencies but increases bespoke UI-state and testing work. Preact remains a viable fallback if a measured Phase 1 production build reveals a material size problem. Vite officially supplies TypeScript templates for all three candidates; Preact officially recommends Vite and documents both native TypeScript support and potential `preact/compat` type incompatibilities with some React libraries. Sources: [Vite templates](https://vite.dev/guide/), [Preact setup](https://preactjs.com/guide/v10/getting-started/), [Preact TypeScript](https://preactjs.com/guide/v10/typescript/), and [React](https://react.dev/learn).

## Locked v1 scope

### Included

- Foundational questionnaire and editable on-device profile.
- Everyday/Natural and Night Out look modules.
- Persistent cruelty-free, vegan, fragrance-free, price, and excluded-brand preferences.
- A manually curated catalog of approximately 100–200 products.
- Guaranteed categories: foundation, concealer, blush, mascara, and lip color. Lipstick, lip gloss, and lip balm normalize to the `lip` recommendation section while retaining their product subtype.
- Up to three explainable recommendations per requested category, including a budget pick when available.
- Static web launch followed by affiliate-feed automation and native wrapping only after validation.

### Excluded from the initial web MVP

- Camera or photo analysis, accounts, email capture, backend services, cloud sync, analytics, automated merchant feeds, LLM classification, native shells, Wedding/Event and Work/Professional looks, and guaranteed primer, bronzer, eyeshadow, eyeliner, or setting-product coverage.

## Starter foundation lines

The initial catalog will curate these 12 currently available lines. Official product pages are the source for shade labels; individual shades must still pass catalog validation and manual review before publication.

| Line | Price tier | Selection evidence |
|---|---|---|
| [Fenty Beauty Pro Filt'r Soft Matte Longwear Foundation](https://fentybeauty.com/en-mg/products/pro-filtr-soft-matte-longwear-foundation-498) | Mid | 50 listed shades spanning light through deep |
| [MAC Studio Fix Fluid SPF 15](https://www.maccosmetics.com/product/13847/120613/products/makeup/face/foundation/studio-fix-fluid-spf-15-24hr-matte-foundation-oil-control) | Mid | 67 shades grouped from light through rich |
| [Estée Lauder Double Wear Stay-in-Place](https://www.esteelauder.com/product/643/22830/product-catalog/makeup/face/foundation/double-wear/stay-in-place-foundation-original-formula) | Prestige | More than 55 shades with cool, neutral, and warm codes through very deep |
| [NARS Light Reflecting Advanced Skincare Foundation](https://www.narscosmetics.com/USA/light-reflecting%E2%84%A2-advanced-skincare-foundation/999NAC0000141.html) | Prestige | 46 shades with explicit depth and undertone descriptions, including deep olive |
| [Haus Labs Triclone Skin Tech Foundation](https://www.hauslabs.com/products/triclone-skin-tech-medium-coverage-foundation) | Prestige | 51 shades across six depth/undertone families |
| [L'Oréal Paris True Match Super-Blendable](https://www.lorealparisusa.com/makeup/face/foundation-makeup/true-match-super-blendable-makeup) | Drugstore | 47 shades with cool, neutral, and warm codes from fair through deep |
| [Maybelline Fit Me Matte + Poreless](https://www.maybelline.com/face-makeup/foundation-makeup/fit-me-matte-poreless-foundation) | Drugstore | 40 shades from very light through deep with cool, neutral, and warm options |
| [Lancôme Teint Idole Ultra Wear](https://www.lancome-usa.com/teint-idole-foundation-reno-pos.html) | Prestige | Shade families span fair, light, medium, tan, and deep |
| [Clinique Even Better Clinical Serum Foundation](https://www.clinique.com/product/1599/80532/makeup/foundations/even-better-clinicaltm-serum-foundation-broad-spectrum-spf-25) | Prestige | Broad coded range from light through deep; fragrance-free documentation supports sensitive filtering |
| [Rare Beauty Liquid Touch Weightless Foundation](https://www.rarebeauty.com/products/liquid-touch-weightless-foundation-1) | Mid | 48 shades with coded depth and undertone descriptions |
| [about-face The Performer](https://aboutface.com/collections/shop-all-about-face/products/the-performer) | Mid | 45 shades with explicit depth/undertone naming and dedicated olive shades |
| [Make Up For Ever HD Skin](https://www.makeupforever.com/us/en/face/foundation/hd-skin-I000075170.html) | Prestige | 40 shades across light, medium, tan, and deep with red, neutral, and yellow undertones |

Backup lines, used only if a core line is discontinued, poorly available, or cannot be sourced through an approved merchant, are [Kosas Revealer Skin-Improving Foundation](https://kosas.com/collections/face-makeup/products/revealer-skin-improving-foundation-spf-25), [Covergirl TruBlend Matte Made](https://www.covergirl.com/face-makeup/foundation-and-skin-tints/trublend-matte-made-liquid-foundation), and [NYX Can't Stop Won't Stop](https://www.nyxcosmetics.com/cant-stop-wont-stop-full-coverage-foundation/NYX_636.html). NYX must not replace a core line unless current stock is reconfirmed because its official product page currently shows widespread unavailability.

Merchant/feed availability is a Phase 8 gate, not a Phase 0 claim. Phase 2 may use direct brand or retailer URLs for demo-only catalog records; affiliate URLs replace them only after program approval.

## Locked recommendation rules

### Undertone result

- Vein, jewelry, and white-versus-cream answers each contribute weight 2; sun response contributes weight 1.
- Each answer votes warm, cool, or neutral. Skipped or “not sure” answers contribute zero.
- Explicit user identification as olive bypasses proxy voting and returns olive.
- The greatest total wins; any tie for the greatest total returns neutral.
- Show the computed result and allow confirmation or override. A user override is authoritative and stores confidence as `user-confirmed`.

### Compatibility and preference filtering

- Shade products require an exact undertone match, except neutral products may match warm or cool users and olive users may match explicit olive or qualified neutral products.
- Shade depth must be the user's selected depth or one adjacent step on the seven-step scale.
- Sensitive users receive only products whose fragrance status has been human-verified or explicitly stated by the brand as fragrance-free. Unknown is excluded.
- Enabling vegan, cruelty-free, or fragrance-free excludes both false and unknown values.
- Maximum price and excluded brands are hard filters. Preferred merchant remains a ranking preference, not a hard filter.

### USD price tiers

Tier boundaries are inclusive at the upper bound and are evaluated using the current approximate product price.

| Category | Drugstore | Mid | Prestige |
|---|---:|---:|---:|
| Foundation | ≤ $20 | $20.01–$40 | > $40 |
| Concealer | ≤ $15 | $15.01–$30 | > $30 |
| Blush | ≤ $15 | $15.01–$30 | > $30 |
| Mascara | ≤ $15 | $15.01–$28 | > $28 |
| Lip | ≤ $12 | $12.01–$25 | > $25 |

Price tiers are catalog metadata and user-selectable hard filters. The separate maximum-price preference, when set, is also applied; a product must satisfy both.

## Architecture boundaries

- The recommendation engine is a deterministic, pure TypeScript module with no UI, storage, browser, network, or Capacitor dependencies.
- Domain models are shared contracts for profiles, preferences, intents, products, shades, tags, and recommendation output.
- UI components depend on domain services through narrow interfaces.
- Storage is accessed through a platform adapter, not directly throughout the UI.
- Affiliate navigation is accessed through one outbound-link adapter.
- The app ships with a bundled, last-known-good catalog and may fetch a newer validated catalog when online.
- LLM classification is an offline catalog-pipeline task and never runs in the user-facing app.
- Affiliate URLs are immutable network-provided values unless a network explicitly documents a permitted transformation.

## Phase 0 — Lock product scope

**Status: Complete as of 2026-07-11.** Reopen only through an explicit scope or architecture decision.

### Work

- [x] Retain Beauty Match as the reversible working name; defer final naming and domain purchase.
- [x] Confirm the narrow catalog strategy and foundation matching in v1.
- [x] Select 12 core foundation lines and three conditional backups.
- [x] Define supported categories and category-relative price tiers.
- [x] Define sensitive-user and unknown-claim filtering.
- [x] Define undertone voting, ties, olive handling, and user override precedence.
- [x] Approve the React/TypeScript/Vite stack and its verification tools.
- [x] Log accepted decisions in `memory.md`.

### Gate

- MVP scope is frozen.
- Foundation lines and supported categories are named.
- Recommendation rules and acceptance criteria are agreed.
- No new v1 features enter after this gate without an explicit scope change.

## Phase 1 — Scaffold the web application

**Status: Complete as of 2026-07-11.** The local quality suite and representative phone and desktop Playwright checks pass; the GitHub Actions workflow is ready to run on push or pull request.

### Work

- [x] Initialize the approved TypeScript web stack.
- [x] Add routing and a mobile-first application shell.
- [x] Configure formatting, linting, type checking, tests, and production builds.
- [x] Add CI checks for build, tests, types, and catalog validation.
- [x] Define `Profile`, `Preferences`, `Intent`, `Product`, `Shade`, `TaggedValue`, and `RecommendationResult` contracts.
- [x] Add storage and outbound-link interfaces.
- [x] Establish accessible design tokens, typography, spacing, focus styles, and tap targets.

### Gate

- Development and production builds pass.
- CI runs the agreed quality checks.
- The empty shell works at representative phone and desktop widths.
- Domain modules do not import UI or Capacitor code.

## Phase 2 — Build the starter catalog

### Work

- Formalize and version the catalog schema.
- Hand-curate approximately 100–200 products.
- Manually enumerate shades for the selected foundation lines.
- Record provenance and confidence for every recommendation-relevant tag.
- Represent unknown claims explicitly rather than treating them as false.
- Add validation for unique IDs, enums, URLs, prices, tag provenance, and shade completeness.
- Add coverage checks across undertone and depth combinations, especially fair, very-deep, and olive profiles.

### Gate

- The catalog passes schema validation.
- Every supported profile has candidates in the categories promised by v1.
- Foundation coverage exists at both depth extremes.

## Phase 3 — Build the profile experience

### Work

- Create the first-launch introduction and one-question-per-screen quiz.
- Implement weighted undertone voting and olive self-identification.
- Show the calculated undertone and allow confirmation or override.
- Add an accessible seven-step depth selector that does not rely on color alone.
- Add skin type and optional profile flags.
- Build an editable profile summary.
- Persist versioned profile data on-device.
- Recover safely from corrupt, missing, or outdated local data.

### Gate

- The quiz can be completed in under three minutes.
- Reloading or reopening restores the profile.
- Every calculated profile attribute is editable.
- Keyboard and screen-reader navigation work.
- Tests cover voting, ties, overrides, olive handling, and malformed stored data.

## Phase 4 — Build preferences and look modules

### Work

- Implement cruelty-free, vegan, fragrance-free, maximum-price, price-tier, excluded-brand, and optional preferred-merchant settings.
- Implement Everyday/Natural and Night Out modules.
- Validate every generated intent object.
- Save recently used looks for one-tap reuse without confusing them with the active session intent.

### Gate

- Persistent preferences survive reload.
- Each module produces a valid intent without repeating profile questions.
- Active and recently used looks behave independently.

## Phase 5 — Implement the recommendation engine

### Processing order

1. Validate inputs.
2. Apply hard preference filters.
3. Select categories requested by the look.
4. Apply profile and shade compatibility.
5. Score intent fit, profile fit, tag confidence, and available quality signals.
6. Apply deterministic tie-breaking, using lower price when otherwise equal.
7. Select up to three picks per category.
8. Include a budget pick when one is available.
9. Generate evidence-based “why this” explanations.

### Required rules

- Unknown status fails a user-selected hard claim filter.
- Sensitive users receive only human-verified or brand-stated fragrance-free products; false and unknown statuses are excluded.
- Olive matches explicit olive shades and qualified neutral shades.
- Shade depth matches within the documented one-step tolerance.
- Empty categories identify the binding filter instead of silently weakening it.
- Displayed prices are approximate.
- Identical inputs always produce identical results.
- Explanations only state claims supported by catalog evidence.

### Gate

- Fixture tests span undertones, depths, extremes, olive profiles, looks, and preference combinations.
- Supported profiles receive at least one valid result per promised category.
- No result violates a hard preference.

## Phase 6 — Complete the recommendation journey

### Work

- Build category-grouped recommendation results.
- Display up to three product cards, a budget marker, and a “why this matches” explanation.
- Add actionable empty states naming the binding filter.
- Display approximate prices honestly.
- Show a clear affiliate disclosure before outbound purchase navigation.
- Allow profile and preference editing without restarting.
- Store privacy-light outbound-click events locally without profile details.
- Reject invalid or non-HTTPS outbound URLs.
- Implement all merchant navigation through the outbound-link adapter.

### Native-link constraint

Capacitor's Browser plugin opens an in-app browser and uses `SFSafariViewController` on iOS; it is not the same as launching the standalone system browser. Before native release, test actual merchant/network links on physical devices and select a platform strategy that preserves permitted affiliate attribution.

### Gate

- Quiz → look → recommendations → merchant works end to end.
- Affiliate disclosure appears in the recommendation journey.
- Invalid URLs fail safely.
- Click logging contains no personal profile details.

## Phase 7 — Validate and publish the web MVP

### Automated validation

- Unit-test scoring, filtering, voting, validation, and storage behavior.
- Component-test the quiz, preferences, looks, and results.
- End-to-end test first-run and returning-user journeys.
- Run catalog coverage tests and accessibility scans.
- Test production builds, offline startup, and responsive layouts.

### Human validation

- Test with 3–5 target users.
- Assess whether matches feel accurate, understandable, and trustworthy.
- Record mismatches by profile, product, and reason.
- Improve curation or recommendation rules until the hand-built catalog produces credible results.

### Publication

- Publish the static site to its stable domain.
- Include About, Privacy, Affiliate Disclosure, and Contact surfaces.

### Gate

- Target users find recommendations credible.
- No critical accessibility failures remain.
- The bundled catalog supports the core experience offline.
- The public site is suitable for affiliate-network review.

## Phase 8 — Affiliate onboarding and data pipeline

### Work

- Apply to Awin/ShareASale and selected merchants after the web app is credible.
- Build an isolated parser for each approved merchant feed.
- Normalize feeds into the versioned catalog schema.
- Dedupe by UPC, then normalized brand and product name.
- Retain unavailable products in the working set but exclude them from publication.
- Add deterministic keyword tagging for explicit brand claims.
- Add offline LLM classification with validated structured output, prompt/model versioning, content hashes, confidence, and provenance.
- Ensure human corrections cannot be overwritten by automated reruns.
- Build the medium-confidence review queue.
- Generate versioned catalog artifacts atomically.
- Validate recommendation coverage before every publish.
- Preserve the last-known-good catalog for rollback.

### Gate

- At least two merchant feeds operate independently.
- One feed failure cannot corrupt the published catalog.
- A human-reviewed sample reaches the target 95% classification accuracy.
- Publication fails closed when schema, accuracy, or coverage checks fail.

## Phase 9 — Capacitor and store release

### Work

- Add Capacitor iOS and Android projects only after web validation.
- Bundle the application and fallback catalog.
- Use Capacitor Preferences for profile and settings.
- Add the required iOS privacy manifest for Preferences/UserDefaults usage.
- Add launch assets, icons, haptics, native sharing, and platform-quality navigation.
- Verify affiliate navigation and attribution on physical iOS and Android devices.
- Test offline behavior, network failures, and catalog rollback.
- Prepare accurate privacy labels, disclosures, metadata, and review notes.
- Test through TestFlight and Play internal testing before submission.

### Gate

- The core experience works in airplane mode.
- Affiliate attribution is verified with permitted network behavior.
- Privacy manifests and store declarations match actual behavior.
- Both native builds pass physical-device testing and are submitted.

## Phase 10 — Launch and measure

### Work

- Add Wedding/Event Glam and Work/Professional looks.
- Apply to Sephora/Rakuten and Ulta/Impact using the live app as a credential.
- Add only privacy-light metrics whose data impact has been documented.
- Measure quiz completion, look completion, recommendation views, outbound clicks, empty-result categories, catalog gaps, and network-reported conversions.
- Run a limited micro-influencer test.
- Treat 5% recommendation-view-to-merchant-click rate as a hypothesis to evaluate, not a guaranteed benchmark.

### Business gate

- Strong clicks with weak conversions: inspect pricing, merchants, availability, attribution, and catalog fit.
- Weak clicks: improve recommendations and presentation before further marketing spend.
- Repeated empty results: rebalance or expand the catalog before adding features.

## Cross-cutting acceptance criteria

- The app never violates a selected hard preference.
- Users can understand and edit the profile attributes driving recommendations.
- Recommendations remain deterministic and explainable.
- Fair, very-deep, and olive profiles are explicit release-test cases.
- The core app remains useful offline except for catalog refreshes and merchant visits.
- Profile and questionnaire data remain on-device in v1.
- Invalid catalogs never replace the last-known-good catalog.
- Affiliate disclosures are conspicuous and affiliate URLs follow network terms.
- Accessibility is tested throughout implementation, not deferred to release.

## Risk register

| Risk | Mitigation |
|---|---|
| Foundation matching is inaccurate | Keep selected shade lines manually curated until automation proves reliable |
| Catalog excludes depth extremes | Make coverage tests release-blocking |
| Feed formats drift | Isolate parsers and retain a last-known-good catalog |
| LLM output is confidently wrong | Use provenance, confidence gates, samples, and immutable human overrides |
| Affiliate attribution is lost | Test real network links on physical devices before store submission |
| Native app is rejected as a thin website | Provide local utility, offline recommendations, saved profiles, native sharing, and polished platform behavior |
| Uninstall removes local profiles | Disclose local-only storage; consider export later rather than adding accounts to v1 |
| Analytics expands privacy obligations | Treat analytics, accounts, and sync as separate future architecture decisions |

## Planning protocol

When planning implementation work:

1. Read this file and `memory.md`.
2. Check the current repository state and existing implementation.
3. Identify the current phase and its unmet gate criteria.
4. Propose the smallest dependency-aware slice that advances that gate.
5. Include verification for each implementation step.
6. Do not silently expand v1 scope or contradict an accepted memory entry.
7. Update this plan only when an accepted decision materially changes it.
