---
name: Repo Public Release Audit
description: Full audit before making a private repository public on GitHub. Covers security, documentation, version consistency, and license.
---

# Repo Public Release Audit

## When to use

Use this skill immediately before changing a GitHub repository from private to public. It is the final gate before public exposure.

## When not to use

- For repositories that are already public — use `security-secret-scan` instead to scan an existing public repo.
- For minor releases of an already-public project — use `github-release-polish` instead.
- When you only want to check documentation — use `github-readme-polish` instead.

## Required workflow

Work only inside `{{project_path}}`. Do not push or change repository visibility until explicitly instructed after this audit.

### Step 1 — Security and secrets scan

Scan all tracked files (skip `node_modules/`, `.git/`, `dist/`, `build/`, `__pycache__/`) for:

- Files named `.env`, `.env.*`, `*.key`, `*.pem`, `credentials.json` — are any tracked by git?
- Patterns: `API_KEY=`, `SECRET=`, `PASSWORD=`, `TOKEN=` followed by a non-placeholder value
- Local machine paths: `/Users/<name>`, `/home/<name>`, `C:\Users\<name>`
- References to private internal projects or codenames

Run: `git ls-files | grep -E "\.(env|key|pem)$"` to detect committed secret files.

If any CRITICAL finding is found, stop and report it before continuing. Do not proceed until the secret is removed and the git history is assessed.

### Step 2 — Version consistency

Read `package.json`, `pyproject.toml`, `Cargo.toml`, or `go.mod` (whichever exists). Note the version.

Check that this version appears in:
- `CHANGELOG.md` with a section header for that version
- `README.md` (if README references version)

Report any mismatch as CRITICAL.

### Step 3 — Required files check

Verify these files exist:
- `README.md` — must have a title, description, and install instructions
- `LICENSE` — must be a recognized open-source license
- `CHANGELOG.md` — must have at least one release entry
- `.gitignore` — must cover `node_modules/`, `dist/`, `.env*`

Missing `README.md` or `LICENSE` is CRITICAL.
Missing `CHANGELOG.md` or `.gitignore` is WARN.

### Step 4 — README quality

Check:
- Title is present
- One-line description or subtitle exists
- Install instructions are present and match the actual package name
- License is mentioned
- No placeholder text remains (`YOUR_REPO`, `your-username`, `[TODO]`)

### Step 5 — Git history check

Run: `git log --oneline -10`

Check for commit messages that reveal private context: internal project names, credentials, or sensitive business information in commit messages.

Run: `git diff HEAD~1 HEAD -- .gitignore 2>/dev/null || true` to verify the .gitignore was not recently weakened.

### Step 6 — Build and test

If a build command exists, run it. Confirm it succeeds.
If tests exist, run them. Confirm they pass.

Report PASS or FAIL for each.

## Verification checklist

Before reporting complete:

- [ ] No `.env` or secret files tracked by git
- [ ] No hardcoded API keys or tokens in source
- [ ] No local machine paths in committed files
- [ ] Version in manifest matches CHANGELOG entry
- [ ] `README.md` has title, description, and install instructions
- [ ] `LICENSE` file exists
- [ ] `.gitignore` covers secrets and build artifacts
- [ ] No placeholder text in README
- [ ] Build and tests pass (or are not applicable)
- [ ] No sensitive content in recent git commit messages

## Final report format

```
REPO PUBLIC RELEASE AUDIT
==========================

Project: {{project_path}}

CRITICAL ISSUES (must fix before going public):
- <list or NONE>

WARNINGS (should fix):
- <list or NONE>

SUGGESTIONS:
- <list or NONE>

Checklist:
[✓] or [✗] No .env secrets tracked
[✓] or [✗] No hardcoded keys in source
[✓] or [✗] No local machine paths
[✓] or [✗] Version consistency
[✓] or [✗] README complete
[✓] or [✗] LICENSE present
[✓] or [✗] .gitignore complete
[✓] or [✗] Build/tests pass

Ready for public: YES / NO
```

## 中文摘要

**仓库公开发布审计**

在将私有仓库改为公开之前使用。检查内容包括：机密文件扫描（.env、API 密钥、本地路径）、版本一致性、必要文件（README、LICENSE、CHANGELOG、.gitignore）、README 质量以及构建测试状态。发现 CRITICAL 问题时必须先修复，不得直接公开仓库。
