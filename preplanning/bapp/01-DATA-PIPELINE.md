# 01 — Product Data Pipeline

The datafeed **is** the product database. The pipeline turns raw affiliate feeds into a richly tagged catalog the recommendation engine can filter on all three axes.

## Pipeline Stages

```
Affiliate feeds (CSV/pipe-delimited)
        │
        ▼
 [1] INGEST — parse, normalize, dedupe
        │
        ▼
 [2] AUTO-TAG — keyword parsing (high-confidence attributes)
        │
        ▼
 [3] LLM CLASSIFY — undertone/shade/finish with confidence scores
        │
        ▼
 [4] REVIEW QUEUE — human review of low-confidence items only
        │
        ▼
 [5] PUBLISH — static JSON catalog consumed by the app
```

## Stage 1: Ingest

**Sources:**
- Awin/ShareASale merchant datafeeds (pipe-delimited or CSV via FTP/download). Fields include: ProductID, Name, Merchant, Link (affiliate link pre-baked), Thumbnail, BigImage, Price, RetailPrice, Category, SubCategory, Description, Manufacturer, UPC, LastUpdated, status.
- Later: Rakuten (Sephora) and Impact (Ulta) feeds — different formats, same normalization target.
- Open Beauty Facts (free, open license) as a supplemental lookup by UPC for ingredient-derived flags (vegan/allergen computed fields).

**Normalization target — one product schema:**

```json
{
  "id": "merchant:productId",
  "name": "", "brand": "", "merchant": "",
  "category": "foundation|concealer|blush|bronzer|eyeshadow|eyeliner|mascara|lipstick|lipgloss|setting|primer|other",
  "price": 0, "currency": "USD",
  "affiliateUrl": "", "imageUrl": "",
  "upc": "", "lastUpdated": "",
  "tags": { },
  "shades": [ ]
}
```

**Rules:**
- Dedupe by UPC first, then by normalized brand+name.
- Map each merchant's category taxonomy to the internal category enum with a per-merchant mapping table (build once per merchant, maintain rarely).
- Drop products with `status != instock` at publish time but keep them in the working set (they come back).

## Stage 2: Auto-Tag (Keyword Parsing)

Reliable, brand-stated attributes only. These are marketing claims brands want found, so names/descriptions state them explicitly.

| Tag | Signals | Confidence |
|-----|---------|-----------|
| `veganClaim` | "vegan", "100% vegan" | High |
| `crueltyFree` | "cruelty-free", "cruelty free", Leaping Bunny mention | High |
| `fragranceFree` | "fragrance-free", "unscented" | High |
| `finish` | "matte", "dewy", "radiant", "satin", "luminous", "natural finish" | Medium-High |
| `coverage` | "full coverage", "medium coverage", "sheer", "buildable" | Medium |
| `longwear` | "long-wear", "24hr", "transfer-proof", "waterproof" | Medium-High |

Every parsed tag stores `{ value, confidence, source: "parse" }` so downstream stages know provenance.

**What parsing must NOT be trusted for:** undertone and shade. Naming conventions are wildly inconsistent (W/C/N codes, "Warm Sand 320", "Buff Beige", undertone-free names like "Chestnut"). A wrong undertone match is the trust-destroying failure mode — it breaks the app's one promise.

## Stage 3: LLM Classification

For each product (and each shade within shade-range products), send name + description + shade name to an LLM with a strict JSON-output prompt:

```
Input:  brand, product name, shade name, description, category
Output: {
  "undertone": "warm|cool|neutral|olive|unknown",
  "depth": "fair|light|light-medium|medium|medium-deep|deep|very-deep|unknown",
  "finish": "...", "coverage": "...",
  "confidence": 0.0-1.0,
  "reasoning": "one sentence"
}
```

**Why LLM over keywords:** it handles the mapping a parser can't — "Buff Beige" → neutral-warm, "W40" → warm/medium-deep in MAC's scheme, "Porcelain" → fair/cool. It knows brand shade-naming conventions.

**Rules:**
- Batch-process the feed; store `source: "llm"` and the confidence score on every tag.
- Confidence ≥ 0.8 → auto-accept. 0.5–0.8 → review queue. < 0.5 → tag as `unknown`, exclude from undertone-matched recommendations (product can still appear in non-shade categories).
- Re-run only on new/changed products (diff by `lastUpdated` + content hash) to control cost.
- Spot-check auto-accepted items periodically: sample 20 random high-confidence classifications per feed refresh and verify.

## Stage 4: Review Queue

A simple internal HTML tool (single-file, your style): shows product image, name, description, LLM's guess + reasoning, and one-tap correction buttons. Human review only touches the 0.5–0.8 confidence band — this turns an impossible manual job (thousands of products) into a reviewable one (dozens per feed refresh).

Corrections store `source: "human"` — the highest-trust tier — and never get overwritten by re-runs.

## Stage 5: Publish

Output a single static `catalog.json` (or per-category chunks if size demands) that the app ships with / fetches. Client-side app filters and ranks locally — no backend, no API server, matches the established build style.

**Refresh cadence:** weekly is enough for v1. Prices drift, but affiliate links resolve to live merchant pages showing current price anyway. Mark price as "approximate" in the UI to manage expectations.

## Scope Control (critical for solo build)

- **v1 catalog: narrow and curated.** ~10–15 foundation lines with well-documented shade systems (brands whose undertone codes are public and consistent), plus broader coverage in eye/lip/cheek where undertone precision matters less.
- Broad catalog expansion is a Phase 3+ activity, gated on the pipeline proving itself.

## Failure Modes to Design Around

1. **Feed drift:** merchants change formats/columns. Keep per-merchant parsers isolated so one break doesn't take down ingestion.
2. **Dead links:** run a periodic link-checker; drop products whose affiliate URLs 404.
3. **Shade data absent from feed:** many feeds list a foundation as ONE product with no shade breakdown. Options: (a) link to the product page and let users pick their shade there (loses per-shade matching precision but preserves the referral), (b) manually enumerate shades for the curated foundation lines. Do (b) for the ~10–15 core lines, (a) for everything else.
4. **LLM hallucinated undertones:** mitigated by confidence gating + spot checks + human-tier overrides.
