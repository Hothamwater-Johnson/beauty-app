# 05 — Affiliate Network Onboarding

## Sequence (ranked for a solo builder with zero traffic)

### Tier 1 — Start here: Awin / ShareASale

**Why first:** free product datafeeds to affiliates (merchant pays a $1 activation per affiliate); structured pipe-delimited/CSV feeds with affiliate links pre-baked; Awin absorbed ShareASale's merchants so one account reaches a large beauty/skincare advertiser pool; approval bar is the lowest of the serious networks.

**Requirements & steps:**
1. Have a live website first (the static web version of the app + a simple "about" page). This is the main approval gate.
2. Sign up as a publisher (Awin requires a ~$1 verification deposit, credited back).
3. Apply to individual beauty merchants within the network.
4. **Request datafeed access per merchant** — and include a short note explaining what you're building. This materially improves approval odds. (Template below.)
5. Pull feeds via the network's FTP/download, run through the ingestion pipeline (see `01-DATA-PIPELINE.md`).

**Merchant application blurb (reuse everywhere):**
> "I'm building a personalized makeup recommendation app that matches users to products by undertone, skin type, and occasion via a guided questionnaire. I need datafeed access to display your products with accurate pricing, images, and your affiliate links as purchase paths. Recommendations are curated and shade-matched, so referred traffic is high-intent."

### Tier 2 — After the app is live: Sephora (Rakuten) & Ulta (Impact)

- **Sephora** via Rakuten Advertising: roughly 5–10% commission, 13,000+ products, 200+ brands. Premium advertisers on Rakuten can apply stricter approval criteria to small/new publishers.
- **Ulta** via Impact: ~2% standard commission, 25,000+ items, Net-37 payment terms, no strict traffic minimums but a real application process.
- **Tactic:** apply once the app is live in stores or at minimum a polished web version with some usage. A working product is the credibility that gets premium programs approved. Rejections aren't permanent — reapply with traction.

### Tier 3 — Later or never: Amazon

- Amazon's legacy Product Advertising API is retired/being retired in favor of the new **Creators API**, and programmatic access now requires **10 qualifying sales in the trailing 30 days** — a chicken-and-egg gate for new affiliates.
- You can still create manual affiliate links (SiteStripe) with a plain Associates account and no API — usable for one-off products, not for a catalog.
- **Decision rule:** ignore Amazon until the app is generating steady sales through other networks; revisit only if specific must-have products are Amazon-exclusive.

### Supplemental — MagicLinks (fallback/accelerator)

Centralizes 5,000+ brands (incl. Sephora, Ulta, Tarte) behind one application with shoppable-link generation. Weaker for bulk datafeeds, useful if per-merchant feed approvals stall or for quick links to brands outside your feed set.

## Compliance Checklist

- [ ] FTC affiliate disclosure visible in-app and on the website ("we may earn a commission from purchases").
- [ ] Follow each network's link-usage terms exactly — **never modify affiliate URL parameters** (breaks attribution and can violate terms).
- [ ] Note cookie windows per program (some are as short as 24h) — set expectations on when clicks convert to commissions.
- [ ] Keep a simple spreadsheet: program, status, commission rate, cookie window, payment terms, feed access status.

## Revenue Reality Check

Early revenue will be small and lumpy: commissions of 2–10% on $15–50 products means $0.30–$5 per conversion, paid on Net-30/37 terms. The affiliate layer proves the model; meaningful revenue follows traffic, which follows the influencer-marketing launch (see `06-ROADMAP.md`). Budget expectations accordingly — the first months of commissions are a signal, not income.
