# AGENTS.md — Chrome Extension Project

This file provides instructions for any AI coding agent working in this repository.
Read it fully before making any changes.

---

## Project context

This is a Chrome browser extension using Manifest V3. It is distributed through the Chrome Web Store.

**Extension name:** `<extension-name>`
**Manifest version:** 3
**Build tool:** `<webpack / rollup / vite / none>`
**Entry points:** background service worker, content scripts, popup

---

## Safety rules

1. Only work inside this project directory.
2. Do not submit to the Chrome Web Store.
3. Do not push to remote unless explicitly instructed.
4. Do not add permissions to `manifest.json` without asking — every permission requires justification at Chrome Web Store review.
5. Do not use `unsafe-eval` or `unsafe-inline` in the Content Security Policy.
6. Do not commit API keys, tokens, or secrets in any extension source file.
7. Do not use `persistent: true` in any background script configuration (deprecated in MV3).
8. Do not add `<all_urls>` or `*://*/*` host permissions without explicit discussion.

---

## File editing rules

- `manifest.json` is the root configuration — changes to it affect permissions, behavior, and store eligibility.
- Background logic uses `service_worker` (not persistent background page).
- Content scripts run in the page context — be careful with DOM manipulation.
- `dist/` or `build/` is the packaged output — do not edit directly.
- Icons referenced in `manifest.json` must exist at the stated paths.

---

## Validation commands

```bash
npm run build            # build the extension
# Load unpacked in Chrome:
# chrome://extensions → Developer mode → Load unpacked → select dist/ or build/
```

Pre-submission checks:
1. Manifest v3 compliance: `manifest_version: 3`, no persistent background
2. All permissions are actually used in code
3. CSP: no `unsafe-eval`, no `unsafe-inline`
4. No hardcoded secrets in source files
5. Build output: no `node_modules/`, no `.env`, no source maps in production

---

## Release checklist

Before submitting to Chrome Web Store:

1. `manifest.json` version is updated
2. `CHANGELOG.md` has a release entry
3. Build output is clean (no dev files)
4. All permissions are justified and minimal
5. Privacy policy URL is in `manifest.json` if extension collects user data
6. Store screenshots exist (at least one 1280×800 or 640×400)
7. Store description is accurate and under 132 characters for the short description
8. Extension tested with `Load unpacked` in Chrome stable

---

## Final report format

```
TASK REPORT
===========

Plan: <what you set out to do>

Files inspected:
- <list>

Changes made:
- <file>: <one-line summary>

Commands run:
- <command>: PASS / FAIL

Results: <summary>

Remaining risks: <anything to verify>
```
