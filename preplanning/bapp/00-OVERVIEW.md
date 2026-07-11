# Beauty Match App — Master Plan Overview

## The Concept

A questionnaire-driven makeup recommendation app. Users complete a foundational profile quiz (undertone, depth, skin type), optionally layer on look-specific quizzes (wedding glam, natural, night out), set persistent preference filters (cruelty-free, vegan, price), and receive curated product recommendations. Revenue comes from affiliate commissions when users purchase through outbound links.

**No camera, no skin-tone detection.** All profiling is questionnaire-based — more honest, faster to ship, and avoids the lighting/calibration accuracy problems that plague photo-based shade matching.

## The Three-Axis Model

Every recommendation is the product of three independent layers:

| Axis | What it captures | Lifecycle |
|------|------------------|-----------|
| **Who you are** | Undertone, depth, skin type, sensitivities | Foundational quiz, persistent, computed once |
| **What you're doing** | Look intent: coverage, finish, longevity, categories in play | Optional look modules, session-based |
| **What you'll accept** | Cruelty-free, vegan, fragrance-free, price ceiling, brand exclusions | Settings, persistent filter |

**Recommendation = base profile → narrowed by look intent → filtered by preferences → ranked.**

## Business Model

- Affiliate commissions (roughly 2–10% depending on program) on purchases referred to merchants (Sephora, Ulta, brand stores) via network product feeds.
- No inventory, no fulfillment, no in-app purchases — the app refers users out to physical-product retailers, which cleanly avoids Apple's 30% commission on digital goods.
- The moat is **curation quality**: the undertone/shade/finish tagging layer that no feed provides and no keyword parser can derive.

## Core Strategic Decisions (already made)

1. **Questionnaire over camera** for profiling.
2. **Affiliate datafeeds are the product database** — no scraping needed. Merchants *want* affiliates to have their feeds.
3. **Awin/ShareASale first**, Sephora (Rakuten) and Ulta (Impact) second, Amazon last (its API is now sales-gated: 10 qualifying sales in 30 days required).
4. **Hybrid tagging pipeline**: keyword parsing pre-fills easy attributes (vegan, finish, coverage); LLM classification handles undertone/shade with confidence scoring; human review only for low-confidence items.
5. **Web app wrapped with Capacitor** for App Store / Google Play distribution — keeps the single-file HTML/JS build style while getting real app-store presence.
6. **Affiliate taps open the system browser** (not an in-app webview) so attribution cookies set correctly.

## Plan Documents

| File | Covers |
|------|--------|
| `01-DATA-PIPELINE.md` | Feed ingestion, tagging architecture, LLM classification, curation workflow |
| `02-QUESTIONNAIRES.md` | Foundational quiz design, look modules, preference settings, scoring logic |
| `03-RECOMMENDATION-ENGINE.md` | Matching/ranking logic, data model, edge cases |
| `04-APP-ARCHITECTURE.md` | Tech stack, Capacitor wrapping, affiliate link handling, App Store review risks |
| `05-AFFILIATE-ONBOARDING.md` | Network application sequence, approval tactics, program specifics |
| `06-ROADMAP.md` | Phased build plan, launch strategy, decision gates |

## The Two Open Scope Questions

These determine the size of the v1 build and should be answered before Phase 2 of the roadmap:

1. **Broad vs. narrow catalog**: every foundation across many brands (huge tagging burden) vs. a tight, high-quality curated set per undertone profile?
2. **Is foundation/shade matching in v1?** Or does v1 lead with categories where tagging is reliable (eye, lip, finish-driven looks) and add foundation matching once the pipeline is proven?

**Recommended default: narrow catalog, foundation matching included but limited to ~10–15 well-documented foundation lines.** Foundation matching is the app's core promise — shipping without it undercuts the pitch — but a narrow set keeps the curation burden survivable for a solo builder.
