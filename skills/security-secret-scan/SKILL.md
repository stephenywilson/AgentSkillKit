---
name: Security Secret Scan
description: Scan a repository for secrets, private paths, .env leaks, and sensitive data before public release or sharing.
---

# Security Secret Scan

## When to use

Use before:
- Making a repository public
- Sharing a codebase with a new team member
- Publishing a package to npm or PyPI
- Deploying to a new environment

## When not to use

- As a substitute for proper secrets management (rotate any found secrets immediately)
- On already-public repositories with exposed secrets — rotate first, scan second, then purge history

## Required workflow

Work only inside `{{project_path}}`. Read files only — do NOT delete or modify any file without explicit instruction. Do NOT log findings to external services.

### Step 1 — Check for tracked .env files

Run:
```bash
git ls-files | grep -E "(\.env|\.env\..+|secrets|credentials)$"
```

Also check:
```bash
git log --all --oneline -- "*.env" "*.key" "*.pem" 2>/dev/null | head -10
```

Any `.env` file tracked by git is CRITICAL.

### Step 2 — Scan source files for secret patterns

Search all source, config, and doc files (skip `node_modules/`, `.git/`, `dist/`, `build/`, `__pycache__/`) for these patterns:

**Hardcoded keys:**
- `API_KEY`, `SECRET_KEY`, `PRIVATE_KEY`, `PASSWORD`, `TOKEN` followed by `=` or `:` and a non-placeholder value (20+ character values)
- AWS keys: pattern `AKIA[0-9A-Z]{16}`
- Google API keys: `AIza[0-9A-Za-z_-]{35}`
- SSH private key headers: `-----BEGIN RSA PRIVATE KEY-----`
- JWT secrets assigned to a variable

**Connection strings:**
- `postgresql://user:password@`, `mysql://user:pass@`, `mongodb://user:pass@`

**Third-party tokens:**
- Patterns that look like real tokens (long alphanumeric strings 30+ chars assigned to a variable named `token`, `secret`, `key`, `auth`)

### Step 3 — Scan for local machine paths

Search for:
- `/Users/<name>/` (macOS)
- `/home/<name>/` (Linux)
- `C:\Users\<name>\` (Windows)

In: README.md, docs/, source files, config files, CI configurations.

### Step 4 — Check .gitignore completeness

Read `.gitignore`. Flag any missing patterns:
- `.env*`
- `*.key`, `*.pem`, `*.p12`, `*.pfx`
- `*.log`
- `secrets/`, `credentials/`
- `.DS_Store`, `Thumbs.db`

### Step 5 — Scan commit messages (last 20)

Run: `git log --oneline -20`

Look for messages that contain:
- Credential values
- References to internal systems by internal name
- "fix: removed secret", "revert: added wrong key" (indicator that a secret was committed)

## Verification checklist

- [ ] No `.env` files tracked by git
- [ ] No hardcoded API keys, tokens, or passwords in source
- [ ] No local machine paths in committed files
- [ ] No database connection strings with credentials
- [ ] `.gitignore` covers `.env*`, `*.key`, `*.pem`
- [ ] No sensitive content in recent commit messages
- [ ] SSH private keys not in repository

## Final report format

```
SECURITY SECRET SCAN
====================

Project: {{project_path}}

CRITICAL FINDINGS:
[CRITICAL] <file>:<approx line> — <description>

WARNINGS:
[WARN] <file>:<approx line> — <description>

.GITIGNORE GAPS:
Missing: <pattern>

CLEAN AREAS:
✓ <what was checked and found clean>

RECOMMENDED ACTIONS:
1. <action for each critical finding>

Note: If secrets were committed, rotate them immediately.
Git history may also need to be purged (BFG Repo Cleaner or git filter-repo).
```

## 中文摘要

**安全机密扫描**

用于在公开或共享代码前检查敏感数据泄露。扫描内容：`.env` 文件是否被 git 追踪、源码中的 API 密钥/Token/密码硬编码、本地机器路径（`/Users/<name>/`）、数据库连接字符串含密码、`.gitignore` 是否覆盖敏感文件。仅读取文件，不自动删除。发现 CRITICAL 问题后需立即轮换密钥，并可能需要清理 git 历史。
