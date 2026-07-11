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
