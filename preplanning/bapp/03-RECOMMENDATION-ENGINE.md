# 03 — Recommendation Engine

Pure client-side function: `(profile, intent, preferences, catalog) → ranked recommendations per category`. No backend. Deterministic, testable, explainable.

## Pipeline

```
catalog.json
   │
   ▼
[1] HARD FILTER — preferences (vegan, cruelty-free, price, brands)
   │
   ▼
[2] CATEGORY SELECT — which categories the look intent includes
   │
   ▼
[3] COMPATIBILITY FILTER — profile match (undertone/depth for shade
    products; skin type for base products)
   │
   ▼
[4] SCORE & RANK — intent fit + tag confidence + quality signals
   │
   ▼
[5] ASSEMBLE — top N per category → "your look" output
```

## Stage Details

### 1. Hard filter (preferences)

Boolean gates. A product missing a required tag is excluded, not penalized — if the user says vegan-only and the product's vegan status is `unknown`, it's out. Better to show fewer trustworthy results than to violate a stated preference.

### 2. Category selection

The intent object lists categories in play. Natural look might be `["tinted-moisturizer","concealer","cream-blush","mascara","lip-balm"]`; glam pulls in setting spray and primer.

### 3. Compatibility filter (profile)

- **Shade products (foundation, concealer, some blush/bronzer):** require `undertone` match (exact, or neutral matches everything) AND `depth` within ±1 step. Products with `undertone: unknown` are excluded from these categories — this is the quality bar that protects trust.
- **Skin-type-sensitive products (foundation, primer, setting):** prefer matching skinType tags; don't hard-exclude, just score.
- **Flag handling:** `hooded-eyes` boosts long-wear/smudge-proof eye products; `sensitive` hard-excludes fragrance-heavy products even if fragranceFree toggle is off.

### 4. Scoring

Simple weighted sum — resist the urge to over-engineer:

```
score = 3 × intentFit        // finish match, coverage match, longwear match
      + 2 × profileFit       // skin type match, flag bonuses
      + 1 × tagConfidence    // human-verified > high-conf LLM > parsed
      + 1 × qualitySignal    // merchant rating if feed provides it, else 0
```

Tie-break by price ascending within the user's tier (cheaper first is a trust-builder for an affiliate app — recommending expensive items first reads as greedy).

### 5. Assembly

- Top 3 per category, with one "budget pick" guaranteed in each trio when available.
- Every recommendation carries a **"why this"** line generated from its tags: "Matte, full-coverage, and transfer-proof — matches your night-out look and warm undertone." Explainability is the differentiator vs. a wall of products; it's also what makes users forgive an occasional miss.

## Output Shape

```json
{
  "look": "night-out",
  "sections": [
    {
      "category": "foundation",
      "picks": [
        { "productId": "...", "why": "...", "isBudgetPick": false }
      ]
    }
  ]
}
```

## Edge Cases

| Case | Handling |
|------|----------|
| No products survive filters in a category | Show the category with "Nothing meets all your filters — relax [specific filter] to see options." Name the binding constraint; never silently show a bad match. |
| Foundation shade granularity absent (product-level link only) | Recommend the product line with "Find your shade — likely [W-range] for you" and link to the merchant's shade picker. Preserves referral, honest about precision. |
| Olive undertone | Match to neutral + explicitly-olive-tagged products; olive users are chronically underserved and vocal — getting this right earns disproportionate word-of-mouth. |
| User's depth at scale extremes (fair, very-deep) | Curate the v1 catalog to guarantee coverage at the extremes. A deep-skinned user getting zero foundation matches is both a trust failure and a predictable PR problem. Test this explicitly. |
| Stale price | Show "~$34 at Ulta" with tilde; link resolves to live price. |

## Testing Strategy

Build a fixture set of ~12 synthetic user profiles spanning the undertone × depth matrix (including extremes and olive) × 4 looks × common preference combos. Assert every profile gets ≥1 pick per requested category. This is the regression suite that catches catalog gaps before users do — rerun on every catalog publish.
