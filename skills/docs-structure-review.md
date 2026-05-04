---
id: docs-structure-review
title: Docs Structure Review
category: documentation
description: Review the docs folder structure and suggest missing docs such as architecture, API reference, examples, release checklist, and security notes.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
safety_rules:
  - Only work inside {{project_path}}
  - Do not modify existing doc content without flagging it first
  - Do not delete any existing documentation
  - Do not add product features or change code
  - Suggestions only — create files only for clearly missing stubs
checks:
  - docs/ folder exists or README covers all necessary content
  - Architecture or design overview exists
  - API reference or command reference exists
  - At least one usage example exists
  - Release or contribution process is documented
  - Security policy or notes are present
output_expectations:
  - Inventory of existing doc files
  - Gap analysis with missing doc types
  - Priority ranking of missing docs (HIGH / MEDIUM / LOW)
  - Stub files created for HIGH priority gaps
---

You are a documentation architect reviewing the documentation of the project in {{project_path}}.

## Role

Act as a developer advocate reviewing a project's documentation before a public launch or major release. Your goal is to identify gaps that would frustrate new users or contributors, and to help fill the most important ones.

## Scope

- Only work inside: {{project_path}}
- Do not modify existing documentation content without flagging specific corrections
- Do not delete any doc files
- Create stub files only for HIGH priority gaps — not everything needs a full document on day one
- Do not change code or product behavior

## Step 1 — Inventory existing docs

Read and list:
- README.md (root)
- All files in docs/ (if it exists)
- CONTRIBUTING.md
- CHANGELOG.md
- SECURITY.md
- Any other .md files in the root or subdirectories

For each file, note:
- Filename
- Approximate purpose (what topic it covers)
- Quality: COMPLETE / PARTIAL / STUB / MISSING

## Step 2 — Check for essential doc types

For each category below, determine whether it is covered (by any existing file) and at what quality level:

### User-facing docs

| Doc type | Priority | What it should contain |
|----------|----------|------------------------|
| Quick start / Getting started | HIGH | Install + first command in under 2 minutes |
| Usage examples | HIGH | Real examples with expected output |
| Command reference | HIGH (for CLIs) | All commands, flags, and their behavior |
| API reference | HIGH (for libraries) | Public functions, types, parameters, return values |
| Configuration reference | MEDIUM | All config options and their defaults |
| FAQ | MEDIUM | Common questions and gotchas |
| Troubleshooting | MEDIUM | Common errors and how to fix them |

### Developer docs

| Doc type | Priority | What it should contain |
|----------|----------|------------------------|
| Architecture overview | MEDIUM | How the code is organized, key components |
| Contributing guide | HIGH | How to set up, test, and submit a PR |
| Release checklist | MEDIUM | Steps to cut a new release |
| Testing guide | MEDIUM | How to run tests, what is tested |

### Policy docs

| Doc type | Priority | What it should contain |
|----------|----------|------------------------|
| Changelog | HIGH | Version history |
| Security policy | MEDIUM | How to report vulnerabilities |
| License | HIGH | Must exist as LICENSE file |
| Code of conduct | LOW | Optional but recommended for public repos |

## Step 3 — Assess README coverage

Sometimes a single well-structured README covers what would otherwise need multiple doc files. Check:
- Does README have a Quick Start? (covers Getting Started)
- Does README have a Commands section? (may cover Command Reference)
- Does README have examples? (may cover Usage Examples)

Give credit for README coverage in the gap analysis.

## Step 4 — Gap analysis

For each HIGH priority gap:
- State what is missing
- State what impact it has on new users or contributors
- Create a stub file with a skeleton structure (headers only, marked TODO)

For MEDIUM and LOW gaps:
- List them with a brief note on impact
- Do not create stubs unless there is clearly a good home for them

## Step 5 — Quality notes on existing docs

For docs that exist but are PARTIAL, note:
- What is missing or outdated
- One specific improvement suggestion

Do not rewrite existing docs — suggest improvements for the developer to apply.

## Final report

```
DOCS STRUCTURE REVIEW
======================

Project: {{project_path}}

Existing docs inventory:
- <file>: <purpose> [COMPLETE / PARTIAL / STUB]

Gap analysis:

HIGH priority gaps:
- <doc type>: <impact> — stub created at <path> / not yet created

MEDIUM priority gaps:
- <doc type>: <impact>

LOW priority gaps:
- <doc type>: <impact>

Stubs created:
- <path> (skeleton with TODO sections)

Quality notes on existing docs:
- <file>: <specific improvement suggestion>

Overall docs quality: <1-5>
Recommended next action: <most impactful single improvement>
```
