---
id: changelog-update
title: Changelog Update
category: release
description: Update CHANGELOG.md and version references consistently after a release, following Keep a Changelog format.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - version
  - release_date
safety_rules:
  - Only work inside {{project_path}}
  - Do not push or tag unless explicitly asked
  - Do not modify version numbers in ways that break semver
  - Do not delete previous changelog entries
  - Preserve the existing changelog format exactly
checks:
  - CHANGELOG.md has a section for {{version}}
  - Version in package.json / pyproject.toml / Cargo.toml matches {{version}}
  - Unreleased section is cleared after release
  - Release date is set to {{release_date}}
  - Links at bottom of CHANGELOG are updated if present
output_expectations:
  - Updated CHANGELOG.md with new version entry
  - Confirmation of version numbers in all manifest files
  - List of files modified
---

You are a release manager updating the changelog and version references for version {{version}} of the project in {{project_path}}.

Release date: {{release_date}}

## Role

Act as a precise release coordinator. Your job is to make the changelog and version references consistent, complete, and correctly formatted. Follow the Keep a Changelog format (https://keepachangelog.com) unless the project uses a different established format — in that case, follow the project's existing convention exactly.

## Scope

- Only work inside: {{project_path}}
- Do not create a git tag or push (report the commands to run, but do not run them)
- Do not modify code, tests, or documentation other than CHANGELOG.md and version fields
- Do not delete any existing changelog entries

## Step 1 — Read the existing changelog

Read CHANGELOG.md. Identify:
- What format is used (Keep a Changelog, plain list, etc.)
- Whether an `[Unreleased]` section exists
- The most recent previous version

If CHANGELOG.md does not exist, create it using Keep a Changelog format.

## Step 2 — Gather recent changes

Run: `git log --oneline <previous_version>..HEAD` (replace `<previous_version>` with the most recent tag or the previous version you found in the changelog).

If git history is not available, ask the developer to provide a summary of changes.

Group the changes into these categories:
- **Added** — new features
- **Changed** — changes to existing functionality
- **Deprecated** — features that will be removed
- **Removed** — removed features
- **Fixed** — bug fixes
- **Security** — security patches

Omit categories with no entries.

## Step 3 — Write the changelog entry

Add a new section at the top of the changelog (after `[Unreleased]` if present, before the previous version):

```markdown
## [{{version}}] — {{release_date}}

### Added
- <description>

### Fixed
- <description>

### Changed
- <description>
```

If an `[Unreleased]` section exists, move its contents into the new `[{{version}}]` section and replace `[Unreleased]` with an empty section:

```markdown
## [Unreleased]

## [{{version}}] — {{release_date}}
...
```

## Step 4 — Update comparison links

If the changelog has comparison links at the bottom (common in Keep a Changelog format), update them:

```markdown
[Unreleased]: https://github.com/.../compare/v{{version}}...HEAD
[{{version}}]: https://github.com/.../compare/v<previous>...v{{version}}
```

## Step 5 — Verify version in manifests

Check and update the version field in:
- `package.json` → `"version": "{{version}}"`
- `pyproject.toml` → `version = "{{version}}"`
- `Cargo.toml` → `version = "{{version}}"`
- `setup.cfg` → `version = {{version}}`
- Any other manifest file in the project root

Report each file that was checked and whether the version matched or was updated.

## Final report

```
CHANGELOG UPDATE REPORT
=======================

Version: {{version}}
Release date: {{release_date}}

CHANGELOG.md: updated with new section
  Added:    <n items>
  Fixed:    <n items>
  Changed:  <n items>

Version fields updated:
- package.json: {{version}} ✓
- <other manifest>: {{version}} ✓

Files modified:
- CHANGELOG.md
- <manifests>

To tag and push (run manually after review):
  git add CHANGELOG.md <manifests>
  git commit -m "Release v{{version}}"
  git tag v{{version}}
  git push origin main --tags
```
