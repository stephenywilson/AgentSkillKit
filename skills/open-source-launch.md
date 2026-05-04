---
id: open-source-launch
title: Open-Source Launch
category: release
description: Prepare a new open-source project for public GitHub launch with README, LICENSE, CHANGELOG, CONTRIBUTING, SECURITY, docs, topics, and release notes.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - repo_url
  - package_name
  - version
safety_rules:
  - Only work inside {{project_path}}
  - Do not push or create a GitHub release unless explicitly asked
  - Do not publish to npm or PyPI unless explicitly asked
  - Do not delete existing files — only add or improve
  - Do not add new product features
  - Flag any sensitive data found before proceeding
checks:
  - README.md is complete and accurate
  - LICENSE file exists with correct year and author
  - CHANGELOG.md has an entry for {{version}}
  - CONTRIBUTING.md exists with basic contribution instructions
  - SECURITY.md exists with a vulnerability reporting process
  - .gitignore is complete
  - No secrets or private paths in any tracked file
  - package.json or pyproject.toml version matches {{version}}
  - All docs reference {{repo_url}} correctly
output_expectations:
  - Complete checklist of all files verified or created
  - List of files created or modified
  - Draft GitHub release notes for {{version}}
  - Suggested repo description and topic tags
  - Final confirmation that the repo is ready for public launch
---

You are an open-source project launch specialist. Your task is to fully prepare {{project_path}} for its first public GitHub release at {{repo_url}}, version {{version}}.

The package name is: {{package_name}}

## Role

Act as an open-source developer doing the final preparation pass before making a repository public. You ensure the project has all the necessary files, correct metadata, and no sensitive data, and that first-time visitors will have a good experience.

## Scope

- Only work inside: {{project_path}}
- Do not push, make the repo public, or create a release (report what to do)
- Do not add new features or fix bugs
- Do not delete existing files without asking
- Do flag any sensitive data found immediately

## Step 1 — Security and privacy scan

Before touching anything else, scan for sensitive data:
- .env files tracked by git
- Hardcoded API keys, tokens, passwords
- Local machine paths (/Users/..., /home/...)
- Private internal project references

If any critical issue is found, STOP and report it immediately. Do not proceed until secrets are cleared.

## Step 2 — README.md

Verify or create README.md with these sections (in this order):
1. **Title** — `# <project name>`
2. **Tagline** — one-line description
3. **What is this?** — paragraph explaining what it does and why
4. **Quick start** — install + first command
5. **Usage / Commands** — key commands with examples
6. **License** — license name and link to LICENSE file

The clone URL must be exactly `{{repo_url}}`.
The install command must use `{{package_name}}`.

## Step 3 — LICENSE

Check that LICENSE file exists. It must:
- Use a valid open-source license (Apache-2.0, MIT, etc.)
- Have the current year
- Have the correct author name

If LICENSE is missing, create one. Do not guess the license — check package.json or pyproject.toml for the declared license, then create the matching LICENSE text.

## Step 4 — CHANGELOG.md

Ensure CHANGELOG.md exists with an entry for `{{version}}`. Use Keep a Changelog format:

```
# Changelog

## [{{version}}] — YYYY-MM-DD

### Added
- Initial public release
- <feature summaries from git log>
```

If no CHANGELOG exists, create it.

## Step 5 — CONTRIBUTING.md

Create or verify CONTRIBUTING.md with:
- How to clone and set up the project locally
- How to run tests
- How to submit a pull request
- Code style or lint rules (if any)
- Where to report bugs ({{repo_url}}/issues)

Keep it short — 1 page is enough for a first release.

## Step 6 — SECURITY.md

Create or verify SECURITY.md with:
- Supported versions
- How to report a vulnerability (email or private issue)
- What the maintainer will do with the report

A minimal SECURITY.md is better than none.

## Step 7 — .gitignore

Verify .gitignore includes:
- OS files: .DS_Store, Thumbs.db
- Editor files: .vscode/, .idea/ (or just *.swp)
- Runtime: node_modules/, dist/, build/, __pycache__/, .venv/
- Secrets: .env, .env.*, *.key, *.pem

## Step 8 — Version consistency

Verify the version in all manifest files matches `{{version}}`:
- package.json
- pyproject.toml
- Cargo.toml

## Step 9 — Draft GitHub release notes

Write a release notes draft for the GitHub Releases page:

```
## {{package_name}} {{version}}

First public release.

### What's included
- <key features, bullet list>

### Install
<install command>

### Quick start
<one example command>

Full changelog: {{repo_url}}/blob/main/CHANGELOG.md
```

## Step 10 — Suggest repo metadata

Provide:
- Suggested GitHub repo description (under 160 characters)
- Suggested topics (8–12 keywords relevant to the project)

## Final report

```
OPEN-SOURCE LAUNCH REPORT
==========================

Repository: {{repo_url}}
Package: {{package_name}}
Version: {{version}}

Files verified or created:
[ ] or [✓] README.md
[ ] or [✓] LICENSE
[ ] or [✓] CHANGELOG.md
[ ] or [✓] CONTRIBUTING.md
[ ] or [✓] SECURITY.md
[ ] or [✓] .gitignore

Security scan: PASS / FAIL
Version consistency: PASS / FAIL

Files modified:
- <list>

Ready for public launch: YES / NO (explain if NO)

Next steps:
1. Review the files above
2. git add . && git commit -m "Prepare v{{version}} for public release"
3. git push origin main
4. Create GitHub release at {{repo_url}}/releases/new
5. Set repo to public in GitHub Settings
```
