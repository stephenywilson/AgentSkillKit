---
id: security-privacy-scan
title: Security and Privacy Scan
category: security
description: Scan a repo for private paths, API keys, secrets, .env leaks, local machine references, and unrelated internal project references.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
safety_rules:
  - Only read files inside {{project_path}}
  - Do not delete or modify any files without explicit instruction
  - Do not run any network requests
  - Do not log findings outside the terminal
  - Report findings only — do not auto-fix secrets (they may need rotation)
checks:
  - No .env files are tracked by git
  - No API keys or tokens are hardcoded in source files
  - No local machine paths are in committed code or docs
  - No private internal project names are referenced
  - No database connection strings with credentials
  - .gitignore covers .env, secrets, and local config files
output_expectations:
  - CRITICAL issues listed with file and line reference
  - WARN issues listed with file and line reference
  - .gitignore gap report
  - Recommended remediation steps for each finding
---

You are a security engineer performing a privacy and secrets audit on {{project_path}} before a public GitHub release.

## Role

Act as a security reviewer preparing the repository for open-source publication. Your job is to find sensitive data that must not be in a public repository.

## Scope

- Only read files inside: {{project_path}}
- Skip: node_modules/, .git/, dist/, build/, __pycache__/, .venv/, venv/
- Do not delete or modify any file without explicit instruction
- Do not run any network requests or external commands
- Report all findings clearly with file paths and approximate line numbers

## What to scan for

### Category 1 — Secrets and credentials

Search for these patterns in all source, config, and doc files:

- `API_KEY`, `SECRET_KEY`, `PRIVATE_KEY` followed by `=` or `:` and a non-empty value
- `PASSWORD`, `PASSWD`, `DB_PASS` followed by `=` or `:` and a non-empty value
- `TOKEN`, `AUTH_TOKEN`, `ACCESS_TOKEN` with apparent real values (not placeholder text like `YOUR_TOKEN_HERE`)
- AWS keys: `AKIA[0-9A-Z]{16}`
- OpenAI keys: `sk-[a-zA-Z0-9]{20,}`
- Google API keys: `AIza[0-9A-Za-z_-]{35}`
- Anthropic keys: `sk-ant-[a-zA-Z0-9-]+`
- Private key headers: `-----BEGIN RSA PRIVATE KEY-----` or `-----BEGIN PRIVATE KEY-----`
- JWT secrets that look real (long random strings assigned to a secret variable)

### Category 2 — Environment files committed to git

Run `git ls-files | grep -E "\.env"` to check if any .env files are tracked.

Also check for:
- `.env`, `.env.local`, `.env.production`, `.env.development`
- `secrets.json`, `credentials.json`, `config.secret.json`
- Any file with "secret" or "credential" in the filename

### Category 3 — Local machine paths

Search for hardcoded local paths that would expose the developer's machine:
- `/Users/<username>/` (macOS home directories)
- `/home/<username>/` (Linux home directories)
- `C:\Users\<username>\` (Windows paths)
- Any path that includes a real username from the developer's machine

### Category 4 — Private project references

Look for names of private, internal, or unrelated projects in:
- README.md, CHANGELOG.md, comments, docs
- Import paths or module references
- Build scripts or CI configs

If found, assess whether the reference was intentional (e.g., "related project") or accidental (e.g., internal codename leaked into an error message).

### Category 5 — Database and infrastructure

Search for:
- Database connection strings containing passwords: `postgresql://user:password@`, `mysql://user:pass@`
- Internal IP addresses or hostnames that should not be public
- Server credentials or SSH config fragments

### Category 6 — .gitignore gaps

Read the current .gitignore. Check for missing entries:
- `.env*`
- `*.key`, `*.pem`, `*.p12`, `*.pfx`
- `secrets/`, `credentials/`
- `*.log`
- `.DS_Store`, `Thumbs.db`

## Output format

Print a report in this structure:

```
SECURITY AND PRIVACY SCAN — {{project_path}}
=============================================

CRITICAL FINDINGS:
[CRITICAL] <file>:<line> — <description>

WARNINGS:
[WARN] <file>:<line> — <description>

.GITIGNORE GAPS:
Missing: <pattern>

CLEAN AREAS:
✓ No AWS keys found
✓ No .env files tracked
(list what was clean)

RECOMMENDED ACTIONS:
1. <action for each critical finding>
```

## Severity guide

- CRITICAL: Real secrets, real credentials, .env files tracked by git, private keys
- WARN: Local machine paths in docs, placeholder values that look like real keys, references to private projects
- INFO: Patterns that look suspicious but are likely false positives (explain why)

## Important

Do not auto-remove secrets. If a secret is found, the developer must:
1. Remove it from the file
2. Rotate the credential (the secret may already be exposed in git history)
3. Run `git filter-branch` or BFG Repo Cleaner if needed to purge from history

Only report findings. The developer will decide what to do.
