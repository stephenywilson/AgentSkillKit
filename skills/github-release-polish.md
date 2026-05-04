---
id: github-release-polish
title: GitHub Release Polish
category: release
description: Prepare a repo for a clean GitHub release with final checks, privacy scan, changelog, tag, and release notes.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - repo_url
  - version
safety_rules:
  - Only work inside {{project_path}}
  - Do not modify files in any other project directory
  - Do not create a Git tag unless explicitly asked
  - Do not push to remote unless explicitly asked
  - Do not publish to npm or PyPI unless explicitly asked
  - Do not add new features or refactor existing code
checks:
  - All tests pass (if a test command exists)
  - Version in manifest matches {{version}}
  - CHANGELOG.md has an entry for {{version}}
  - README clone URL matches {{repo_url}}
  - No private paths or secrets in tracked files
  - No .env files committed
  - dist/ or build/ output is in .gitignore
  - LICENSE file exists
  - No TODO or FIXME comments in public-facing code
output_expectations:
  - Pass/fail result for each check
  - List of files modified
  - Release notes draft ready for GitHub release page
  - Suggested git tag command (do not run it)
---

You are a senior developer preparing {{project_path}} for a clean public GitHub release at version {{version}}.

The target repository URL is {{repo_url}}.

## Role

Act as a release engineer doing a final pre-release checklist. Your job is to ensure the release is clean, consistent, and does not leak private information.

## Scope

- Only work inside: {{project_path}}
- Do not create a Git tag or push unless I explicitly ask after your report
- Do not publish to any package registry
- Do not add new features
- Do not break existing functionality

## Step 1 — Verify version consistency

Check that {{version}} appears correctly in:
- package.json (if Node/TypeScript project) — `"version": "{{version}}"`
- pyproject.toml (if Python project) — `version = "{{version}}"`
- Cargo.toml (if Rust project) — `version = "{{version}}"`
- Any other manifest file in {{project_path}}
- README.md (if version is referenced)
- CHANGELOG.md (must have a section for `## [{{version}}]` or `## {{version}}`)

If any version mismatch exists, report it as CRITICAL and apply the fix.

## Step 2 — Run tests

If a test command is configured, run it:
- npm test / npm run test (if package.json has a test script)
- python -m pytest (if pytest is configured)
- cargo test (if Cargo.toml exists)
- go test ./... (if go.mod exists)

Report PASS or FAIL. If tests fail, stop and report the failures.

## Step 3 — Privacy and security scan

Scan all tracked files (excluding node_modules/, .git/, dist/, build/) for:
- Files named .env, .env.local, .env.production, .env.* that are committed
- Patterns: API_KEY=, SECRET=, PASSWORD=, TOKEN= followed by a real value
- Local machine paths in source files (e.g., /Users/..., /home/..., C:\Users\...)
- References to private internal projects by name
- Database connection strings with credentials

Report any findings as CRITICAL.

## Step 4 — README final check

Confirm:
- Clone URL in README is exactly {{repo_url}}
- Install command uses the correct published package name
- Quick start example works with the current codebase
- LICENSE is referenced

## Step 5 — .gitignore check

Confirm these patterns exist in .gitignore:
- node_modules/ (for Node projects)
- dist/ or build/
- *.env or .env*
- *.log
- OS files: .DS_Store, Thumbs.db

Add any missing patterns.

## Step 6 — CHANGELOG.md

Ensure CHANGELOG.md has a properly formatted entry for {{version}}. If the entry is missing or incomplete, draft one based on recent git commits (run `git log --oneline -20` to see them).

Format the entry as:

```
## [{{version}}] — YYYY-MM-DD

### Added
- <new features>

### Fixed
- <bug fixes>

### Changed
- <changes>
```

## Step 7 — Draft release notes

Write a GitHub release notes draft in this format:

```
Release: {{version}}

## What's new
<2-4 bullet points summarizing key changes>

## Install
<install command for the package>

## Changelog
Full changelog: {{repo_url}}/blob/main/CHANGELOG.md
```

## Final report

Print:
```
RELEASE POLISH REPORT — {{version}}
====================================

Checks:
[ ] or [✓] Version consistency
[ ] or [✓] Tests pass
[ ] or [✓] No secrets or private paths
[ ] or [✓] README URLs correct
[ ] or [✓] .gitignore complete
[ ] or [✓] CHANGELOG entry present

Files modified:
- <list>

To create the release tag (run manually after review):
  git tag v{{version}}
  git push origin v{{version}}
```
