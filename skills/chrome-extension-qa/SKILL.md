---
name: Chrome Extension QA
description: Pre-submission QA checklist for Chrome extensions. Covers manifest v3 compliance, permission audit, CSP, content script safety, and Chrome Web Store readiness.
---

# Chrome Extension QA

## When to use

Use before submitting a Chrome extension to the Chrome Web Store, before a version update, or after any significant code change.

## When not to use

- For Firefox or Safari extensions — many checks are Chrome-specific (manifest v3, CSP rules differ).
- For general web app security review — use `ai-code-review` or `security-secret-scan` instead.

## Required workflow

Work only inside `{{project_path}}`. Do not submit to the Chrome Web Store. Do not modify source files unless a CRITICAL issue requires a minimal fix.

### Step 1 — Manifest.json audit

Read `manifest.json`. Check:

**Version:**
- `manifest_version` must be `3` (Manifest V2 is deprecated)
- `version` matches `{{version}}`

**Required fields:**
- `name`, `version`, `manifest_version` are present
- `description` is present and under 132 characters
- `icons` are defined (16, 48, 128 sizes recommended)

**Permissions audit:**
List all requested permissions. For each one, verify it is actually used in the extension code. Flag unnecessary permissions as WARN — the Chrome Web Store rejects extensions with excessive permissions.

Common permissions to scrutinize:
- `tabs` — is the tab URL or content actually needed?
- `storage` — is storage actually used?
- `activeTab` vs broad `tabs` — prefer `activeTab` if only the current tab is needed
- `<all_urls>` or `*://*/*` — flag these as HIGH SCRUTINY if present

**Content Security Policy:**
- `content_security_policy.extension_pages` should restrict `script-src` to `'self'`
- No `unsafe-eval` or `unsafe-inline` in script-src
- `object-src` should be `'none'`

### Step 2 — Background service worker (Manifest V3)

If `background.service_worker` is defined:
- It must use `service_worker` syntax (no `persistent: true`)
- No DOM access in the service worker (it runs in a non-DOM context)
- Long-running operations must use `chrome.alarms` or `chrome.offscreen`, not `setInterval`

### Step 3 — Content script review

For each content script in `content_scripts`:
- Is `matches` as specific as possible? Avoid `<all_urls>` unless genuinely needed.
- Does the content script access `innerHTML` or `eval`? Flag as WARN.
- Does the content script send/receive messages? Verify the message handler validates the sender.

### Step 4 — Data handling and privacy

- Does the extension collect user data? If so, is a privacy policy URL provided in the manifest?
- Does the extension make network requests? To which domains? Are they listed in `host_permissions`?
- Are any hardcoded API keys or tokens present in the extension source? (CRITICAL if found)
- Is user data stored with `chrome.storage`? Is sensitive data encrypted before storage?

### Step 5 — Build and packaging check

- Run the build command if applicable
- Verify the built extension directory contains only the files it needs — no `node_modules/`, no `.env`, no source maps in production unless intentional
- Check that `icons` referenced in `manifest.json` exist at the stated paths

### Step 6 — Chrome Web Store readiness

- Screenshots exist (required: at least one 1280×800 or 640×400 screenshot)
- Promotional images exist if desired (440×280 small tile, 920×680 large tile)
- Store description is written (not a placeholder)
- Extension has been tested in Chrome with `Load unpacked`

## Verification checklist

- [ ] `manifest_version: 3`
- [ ] All permissions are actually used
- [ ] No `unsafe-eval` or `unsafe-inline` in CSP
- [ ] Background uses `service_worker` (not persistent background page)
- [ ] Content script `matches` are appropriately scoped
- [ ] No hardcoded secrets in extension source
- [ ] Build output contains no `node_modules/`, `.env`, or dev files
- [ ] Icons exist at manifest-specified paths
- [ ] Store screenshots exist

## Final report format

```
CHROME EXTENSION QA REPORT
===========================

Extension: {{extension_name}}
Version: {{version}}

Manifest audit:         PASS / FAIL
Permissions audit:
  Requested: <list>
  Unnecessary: <list or NONE>
CSP:                    PASS / FAIL
Service worker:         PASS / FAIL / N/A
Content scripts:        PASS / FAIL / N/A
Data handling:          PASS / FAIL
Build output:           PASS / FAIL

CRITICAL ISSUES:
- <list or NONE>

WARNINGS:
- <list or NONE>

Chrome Web Store ready: YES / NO
```

## 中文摘要

**Chrome 插件 QA 检查**

在提交 Chrome Web Store 或版本更新前使用。检查内容：Manifest V3 合规性、权限最小化（无多余权限）、CSP（禁止 `unsafe-eval`/`unsafe-inline`）、背景 Service Worker 正确用法、内容脚本作用域、数据安全（无硬编码密钥、隐私政策）、打包产物清洁性（无 node_modules/.env）以及商店提交素材完整性。
