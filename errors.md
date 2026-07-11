# Error Log

Record an error here only when resolving it takes more than two attempts.

## Entry format

### YYYY-MM-DD — Short error title

- **Context:** What was being attempted.
- **Error:** The observed failure or message, with secrets and personal data removed.
- **Attempts:** What was tried and why it did not work.
- **Resolution:** What ultimately fixed the issue.
- **Prevention:** A test, check, or practice that can prevent recurrence.

## Errors

### 2026-07-11 — Playwright first-focus assertion retained prior page focus

- **Context:** The Phase 1 end-to-end suite was verifying that the skip link is the first keyboard-focusable element after route navigation.
- **Error:** The assertion repeatedly reported the skip link as inactive even though the element was present and focusable.
- **Attempts:** The test first pressed Tab after clicking the Profile navigation link, which retained focus from the click. Navigating directly to the same hash route also preserved document focus. Navigating through `about:blank` created a fresh document but the page-level keyboard press still did not anchor focus reliably.
- **Resolution:** Press Tab through the loaded document body on a fresh page, which models first in-document keyboard navigation and consistently focuses the skip link in both phone and desktop Chromium projects.
- **Prevention:** For first-focus browser tests, start from a fresh document and send keyboard input through the document body rather than relying on focus state left by earlier pointer navigation.

### 2026-07-11 — Draft catalog candidate selection did not meet stable invariants

- **Context:** The Phase 2 population script was selecting 27 records for each non-foundation category from a public discovery dataset.
- **Error:** Initial generation found only 16 usable concealers; after supplemental records it found 26; a later balanced selection produced a normalized duplicate product that the catalog schema rejected.
- **Attempts:** The importer first required complete discovery fields, then relaxed missing image/link handling, then added current first-party concealers. The resulting set was still one record short. Adding another verified concealer reached the count, but balancing exposed duplicate names whose raw strings differed only in punctuation or markup.
- **Resolution:** Add nine explicit first-party concealer fallbacks, normalize candidate identity with the same slug-style comparison used for stable IDs, and select within price-tier buckets before filling remaining slots.
- **Prevention:** Keep minimum-count, normalized-identity, and tier-distribution checks in catalog generation and always run schema plus coverage validation after regeneration.
