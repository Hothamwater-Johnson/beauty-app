# 02 — Questionnaire Design

Three tiers, matching the three-axis model. First-run friction must stay low: the foundational quiz is the only mandatory step and should take under 3 minutes.

## Tier 1: Foundational Quiz (mandatory, first launch)

Establishes the persistent profile. Everything else keys off this.

### Undertone (the critical one — use multiple proxy questions and vote)

No single question is reliable, so ask 3–4 and score by majority:

1. **Vein check:** "Look at the veins on your inner wrist in natural light. Do they look more blue/purple, green, or a mix?" → blue = cool, green = warm, mix = neutral
2. **Jewelry:** "Which flatters your skin more — silver or gold? (Or both equally?)" → silver = cool, gold = warm, both = neutral
3. **Sun response:** "In the sun, do you burn easily, tan easily, or burn then tan?" → burn = leans cool, tan = leans warm (weak signal, weight lower)
4. **White vs. cream:** "Does pure white or off-white/cream look better against your face?" → white = cool, cream = warm

Scoring: weighted vote → `cool | warm | neutral | olive`. Include an "I've been told I have olive undertones" fast-path option since olive users often already know and the proxy questions misclassify them.

**Always show the result and let the user override it.** "Based on your answers, you're likely warm-undertoned. Does that match what you've heard from makeup artists or shade-matching before?" Self-correction beats forcing the algorithm's guess.

### Depth

Visual scale selector — a row of 7 labeled swatches (fair → very deep). Tapping a swatch is faster and more accurate than words. Store as `fair | light | light-medium | medium | medium-deep | deep | very-deep`.

### Skin type & flags

- Skin type: oily / dry / combination / normal (one tap)
- Optional flags: acne-prone, sensitive/fragrance-reactive, mature skin, hooded eyes (affects eye-look recommendations)

### Output: the Profile object

```json
{
  "undertone": "warm", "undertoneConfidence": "high|user-confirmed",
  "depth": "medium",
  "skinType": "combination",
  "flags": ["hooded-eyes"],
  "createdAt": "", "version": 1
}
```

Stored locally (localStorage in web build / Capacitor Preferences in app build). No account required for v1 — zero-friction, and no backend to build or secure.

## Tier 2: Look Modules (optional, repeatable)

Each look is a short 3–5 question module that produces an **intent object**, never re-asking base profile questions.

### Launch set (4 looks)

| Look | Key questions | Intent output |
|------|--------------|---------------|
| **Everyday / Natural** | Coverage comfort? Finish preference? 5-min or 15-min routine? | sheer-medium coverage, skin-like finish, minimal categories |
| **Night Out** | Bold eye or bold lip? Longevity needs? | long-wear, fuller coverage, statement category flagged |
| **Wedding / Event Glam** | Photographed heavily? Crying likely (waterproof)? All-day wear? | transfer-proof, waterproof mascara, setting products included |
| **Work / Professional** | Conservative or expressive environment? | polished-neutral palette, medium coverage |

### Intent object

```json
{
  "look": "night-out",
  "coverage": "medium-full",
  "finish": "matte",
  "longwear": true,
  "categories": ["foundation","concealer","eyeshadow","eyeliner","mascara","lipstick","setting"],
  "statement": "eye"
}
```

Looks are session-based but recently-used looks are saved for one-tap reuse ("Your looks").

## Tier 3: Preferences (persistent settings)

A settings screen, not a quiz:

- Cruelty-free only (toggle)
- Vegan only (toggle)
- Fragrance-free only (toggle)
- Price ceiling per product (slider) and/or "drugstore / mid / prestige" tier picker
- Excluded brands (multi-select)
- Preferred merchants (optional)

```json
{
  "crueltyFree": true, "vegan": false, "fragranceFree": false,
  "maxPrice": 40, "excludedBrands": [], "tiers": ["drugstore","mid"]
}
```

Applied as a hard filter at recommendation time — preferences never influence ranking, they gate the candidate set.

## UX Principles

1. **One question per screen**, big tap targets, progress indicator. Mobile-first.
2. **Explain why you're asking** in one line ("Undertone determines which foundation shades won't look orange or ashy on you").
3. **Every result is editable.** Profile screen shows current undertone/depth/type with an "adjust" affordance.
4. **Re-quiz prompt** if the profile is >12 months old (undertone doesn't change; depth can seasonally).
5. **No account, no email gate in v1.** Ask for nothing you don't need; it's a conversion killer and a data liability.
