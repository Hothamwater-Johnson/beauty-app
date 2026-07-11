# 06 — Roadmap

Phased so that each phase produces something usable and each gate is a real go/no-go decision, not a formality. Timeboxes assume solo, part-time vibe-coding pace.

## Phase 0 — Decisions & Scaffolding (1 week)

- [ ] Answer the two scope questions (see `00-OVERVIEW.md`): catalog breadth, foundation-in-v1. **Default: narrow catalog, foundations limited to 10–15 well-documented lines.**
- [ ] Pick the 10–15 foundation lines: prioritize brands with public, consistent undertone/depth shade systems and broad depth-range coverage (must cover fair through very-deep — test the extremes).
- [ ] Name, domain, static hosting set up.
- [ ] Repo + Claude Code workflow initialized.

**Gate:** scope locked. No feature additions past this point until Phase 4.

## Phase 1 — Web App Core (2–4 weeks)

- [ ] Foundational quiz (undertone voting logic, depth swatch picker, skin type, flags) → profile stored locally.
- [ ] Preferences settings screen.
- [ ] Two look modules only (Everyday + Night Out) — the other two come later.
- [ ] Recommendation engine as a pure JS module with the fixture-based test suite (12 synthetic profiles × looks × preferences).
- [ ] **Hand-built starter catalog (~100–200 products, manually tagged)** so the app works end-to-end before the pipeline exists. This de-risks everything: the engine, the UX, and the demo needed for affiliate applications.

**Gate:** end-to-end demo works — quiz → profile → look → sensible recommendations → outbound links. Show it to 3–5 target users; if the recommendations don't feel right with a hand-curated catalog, the pipeline won't save it.

## Phase 2 — Affiliate Onboarding + Data Pipeline (2–4 weeks, overlaps Phase 1 tail)

- [ ] Publish the web app to the domain (this is the application credential).
- [ ] Apply: Awin/ShareASale publisher account → beauty merchants → datafeed access requests (with the blurb from `05-AFFILIATE-ONBOARDING.md`).
- [ ] Build ingestion for the first approved merchant feed (parser isolated per merchant).
- [ ] Build keyword auto-tagger, then LLM classification with confidence gating.
- [ ] Build the single-file review-queue tool; process the first feed.
- [ ] Swap hand-built catalog for pipeline-generated `catalog.json`; rerun the fixture suite.

**Gate:** at least 2 merchant feeds flowing through the pipeline with undertone tags at acceptable spot-check accuracy (target: ≥95% on human-verified sample). If LLM classification accuracy is poor, fall back to shade-line manual curation for foundations and pipeline-tag only the easy categories.

## Phase 3 — Capacitor Wrap & Store Submission (2–3 weeks)

- [ ] Capacitor init, iOS + Android shells, system-browser affiliate link handling (`Browser.open()`).
- [ ] Native polish pass: launch screen, icons, haptics, transitions (App Store 4.2 defense).
- [ ] Apple Developer + Play Console accounts; signing; TestFlight/internal-testing builds.
- [ ] Privacy labels (nearly empty — no accounts, no server), FTC disclosure in app description and UI.
- [ ] Submit both stores; budget for one iOS rejection-and-resubmit cycle.

**Gate:** live in both stores.

## Phase 4 — Launch (timing driven by budget)

- [ ] Add remaining look modules (Wedding Glam, Work).
- [ ] Apply to Sephora (Rakuten) and Ulta (Impact) with the live app as credential.
- [ ] Influencer marketing spend (own budget decision): micro-influencers in the shade-matching/beauty-education niche outperform generic beauty influencers for this app's pitch — the product's story is "finally, matching that works," which is an educator's content, not a haul.
- [ ] Instrument: quiz completion rate, look usage, click-through per product, category gaps (profiles that got thin results).

**Gate (the business go/no-go):** after the first marketing push — does click-through to merchants exceed ~5% of recommendation views, and do any conversions register? If clicks are strong but conversions aren't, the problem is catalog/price tier, not the app. If clicks are weak, the recommendations aren't landing — revisit curation before spending more on traffic.

## Phase 5 — Iterate (ongoing)

- Expand catalog breadth (more merchants, more foundation lines) as the pipeline proves itself.
- Add Sephora/Ulta feeds when approved.
- Consider: saved routines, shade "passport" (shareable profile card — organic-growth mechanic), seasonal look modules.
- Revisit Amazon only if steady sales exist elsewhere.

## Solo-Builder Risk Register

| Risk | Mitigation |
|------|-----------|
| Tagging burden balloons | Narrow v1 scope is the mitigation — hold the line at 10–15 foundation lines |
| Merchant feed approvals stall | MagicLinks fallback; more merchants applied to than needed |
| iOS review rejection | Bundled-assets architecture + native polish; budget a resubmit cycle |
| Influencer spend flops | Phase 4 gate metrics decide before second spend; micro-influencer tests are cheap |
| Motivation dip mid-build | Phase 1's hand-built catalog means a working demo exists early — the project is showable from week 3–4 |
