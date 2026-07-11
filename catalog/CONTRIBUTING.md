# Catalog curation

Catalog entries are manually researched records, not marketing copy. Use the official brand product page for product claims and shade labels. Use a reputable merchant only when the brand does not publish price or availability.

## Entry checklist

1. Use a stable lowercase kebab-case product ID. Keep lip subtype while setting its category to `lip`.
2. Record approximate USD price and calculate the category-relative tier from `PLAN.md`.
3. For every tag, record `value`, provenance, confidence, an ISO verification time, and evidence with an HTTPS URL and short note. Missing or conflicting evidence is `unknown`, never `false`.
4. Record an available direct HTTPS offer and its verification time. These links are not affiliate links.
5. For foundations, transcribe every current official shade label. Assign the seven-step depth and undertone manually; record the official page as evidence. Neutral may qualify olive users, but never label a shade olive without explicit olive evidence.
6. Run `npm run validate:catalog`. Resolve schema and release-blocking coverage failures before review.

## Review

Manually review every foundation shade and at least five entries in every other category against their evidence. Prices are snapshots and remain approximate in the future UI.
