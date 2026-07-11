# 04 — App Architecture & Distribution

## Guiding Constraint

Keep the established build style: HTML/JS web app, no backend, client-side everything. Distribution requirement: real App Store / Google Play presence (a website-only pitch reads as amateur to 2026 beauty consumers). The bridge is **Capacitor** — build a web app, wrap it in a native shell.

## Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| UI | Vanilla JS or lightweight framework (Preact if needed), single-page | Matches vibe-coding workflow; no build-pipeline complexity until Capacitor requires it |
| State | Local: `localStorage` (web) → Capacitor Preferences (native) | Profile, preferences, saved looks. No accounts, no server. |
| Catalog | Static `catalog.json` bundled with app + fetched update check | Ships offline-capable; refresh pulls newer catalog when online |
| Recommendation engine | Pure JS module, deterministic | Testable in isolation; runs identically in web and wrapped builds |
| Wrapper | **Capacitor** | Modern successor to Cordova; real store distribution; native APIs available later (notifications) |
| Hosting (web version) | Static hosting (GitHub Pages / Netlify / Cloudflare Pages) | Free; the web URL doubles as the affiliate-application credential |

## Architecture Diagram

```
┌──────────────────────────────────────┐
│  App (HTML/JS, single codebase)      │
│                                      │
│  Quiz UI ─→ Profile store (local)    │
│  Look modules ─→ Intent (session)    │
│  Settings ─→ Preferences (local)     │
│                                      │
│  Recommendation engine (pure JS)     │
│      ▲                               │
│      │ catalog.json (bundled +       │
│      │ update-checked from static    │
│      │ host)                         │
│                                      │
│  Product cards ─→ [tap] ─→ SYSTEM    │
│  BROWSER opens affiliate URL         │
└──────────────────────────────────────┘
   │ wrapped by
   ▼
Capacitor shell → App Store (iOS) + Google Play (Android)
```

## Affiliate Link Handling (critical detail)

- **Taps must open the system browser** (`Browser.open()` via Capacitor's Browser plugin, or at minimum SFSafariViewController on iOS), **never a plain in-app webview** — in-app views can strip cookies/attribution, killing the commission.
- The app sells nothing digital in-app → **no Apple 30% exposure**. Referring users out to buy physical products from retailers is a clean, allowed position.
- Append/verify affiliate tracking parameters at tap time; log the tap locally for your own analytics (which products get clicked → informs curation).
- Disclose affiliate relationships in-app (FTC requirement): a clear "we may earn a commission" line on recommendation screens and in the app description.

## App Store Review Risk (plan for this now)

Apple rejects thin "website in a box" apps under the minimum-functionality guideline (4.2). Mitigations:

1. **Core experience lives in the app**, not a remote URL: quiz, profile, engine, and catalog all run locally. The app works in airplane mode (except outbound purchases). This is the single strongest defense.
2. Native touches: haptics on quiz completion, share sheet for looks, proper launch screen, app-quality navigation transitions.
3. Don't ship v1.0 as a literal webview pointing at the website URL — bundle the assets.
4. Google Play is more permissive; expect iOS to be the gating review.

## Mac Build Requirements (the one desktop dependency)

- Xcode (free) + Apple Developer Program ($99/yr) for iOS signing and submission.
- Android Studio + Play Console ($25 one-time) for Android.
- Capacitor workflow: `npm i @capacitor/core @capacitor/cli` → `npx cap init` → `npx cap add ios android` → web assets sync with `npx cap sync` → open in Xcode/Android Studio to build and submit.
- This is compatible with the existing Claude Code + Mac setup; the wrap step is infrequent (only on native-shell changes), while web-asset updates are the routine dev loop.

## Sequencing Note

The **web version is not wasted work** — it is:
1. The development target (fastest iteration loop).
2. The credential for affiliate program applications (they want to see a live site).
3. The same codebase that gets wrapped for stores when influencer-marketing launch is ready.

Build web-first, wrap when launch approaches. Same code, two distribution moments.

## Privacy Posture

- No accounts, no server, no PII collected in v1 → App Store privacy labels are nearly empty, GDPR/CCPA surface is minimal.
- If/when analytics are added, prefer privacy-light options and update store labels accordingly.
- The quiz asks about skin characteristics — kept on-device, this stays a non-issue; sync it to a server later and it becomes a data-protection obligation. Defer accounts as long as possible.
