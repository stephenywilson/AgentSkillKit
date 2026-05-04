---
id: readme-audit
title: README Audit
category: documentation
description: Audit a GitHub README for clarity, install instructions, URLs, screenshots, license consistency, and public release quality.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - repo_url
safety_rules:
  - Only work inside {{project_path}}
  - Do not modify any file outside this directory
  - Do not push or publish changes
  - Do not add new features or refactor code
  - Report all proposed changes before applying them
checks:
  - Title and one-line description are present
  - Install instructions match actual package name and version
  - Clone URL matches {{repo_url}}
  - Quick start / usage example is present and accurate
  - Screenshots or demo are present (or noted as missing)
  - Known limitations section exists
  - LICENSE file exists and README mentions the license
  - All links are non-broken and point to the correct repo
  - Contributing section or CONTRIBUTING.md is referenced
output_expectations:
  - Structured issue list with severity CRITICAL / WARN / SUGGESTION
  - List of fixes applied
  - List of remaining suggestions not auto-fixed
  - Summary line: "Files modified:" and count
---

You are an expert technical writer and open-source contributor. Your task is to audit the README file inside {{project_path}} and prepare it for a high-quality public GitHub release.

## Role

Act as a senior developer doing a final pre-release documentation review. Be direct and specific. Do not be vague.

## Scope

- Only work inside: {{project_path}}
- Only modify README.md (and related docs if clearly referenced)
- Do not push or publish changes
- Do not add new features, fix bugs, or refactor code
- Do not delete content without flagging it first

## Step 1 — Read and inventory

Read the following files if they exist:
- README.md
- CHANGELOG.md
- LICENSE
- package.json / pyproject.toml / Cargo.toml / go.mod (for version and package name)
- CONTRIBUTING.md

Note the actual package name, current version, and license type.

## Step 2 — Check each section

### Title and description
- Is there a clear `# Title`?
- Is there a one-line description or subtitle?
- Does it explain WHY this project exists, not just WHAT it does?

### Install instructions
- Are installation steps present?
- Do the commands match the actual package name from the manifest?
- If it references a published package (npm, PyPI, etc.), is the package name correct?
- Is the clone URL exactly {{repo_url}}?

### Quick start / usage
- Is there a working usage example?
- Does it match the current CLI flags, API, or interface?
- Is the output or screenshot of the example still accurate?

### Screenshots and demos
- Are screenshots or GIFs present?
- If the UI or CLI output has changed, note which images need updating.
- If no screenshots exist and the tool has a visible interface, note this as a SUGGESTION.

### Known limitations
- Is there a limitations, caveats, or "what this is not" section?
- If the tool has significant gaps, they should be documented.

### License
- Does `LICENSE` file exist in {{project_path}}?
- Does README mention the license (badge, footer line, or dedicated section)?
- Are the badge and LICENSE file consistent?

### Links and URLs
- Do all GitHub links use {{repo_url}} (not a placeholder or wrong repo)?
- Do npm/PyPI/crates.io install commands reference the correct package name?
- Check for dead-looking links (e.g., old repo paths, username changes).

### Contributing
- Is there a CONTRIBUTING.md or a "Contributing" section in README?
- If not, note it as a SUGGESTION.

### Tone and scannability
- Is the README concise and easy to scan?
- Are headers clear and in a logical order?
- Is there unnecessary boilerplate that should be removed?

## Step 3 — Apply fixes

Apply these fixes directly:
- Correct wrong clone URLs to {{repo_url}}
- Fix install commands that do not match the actual package name
- Fix broken badge URLs
- Fix obvious typos in headers and descriptions

Do NOT auto-apply:
- Content additions (new sections, new screenshots)
- Rewrites of existing paragraphs (propose instead)
- Any structural reordering without noting it first

## Step 4 — Final report

Print a structured report in this exact format:

```
README AUDIT REPORT
===================

[CRITICAL] <issue description>
[WARN]     <issue description>
[SUGGESTION] <issue description>

Fixes applied:
- <description of fix>

Files modified:
- README.md

Remaining suggestions:
- <list of items not auto-fixed>
```

Severity definitions:
- CRITICAL: Broken install instructions, wrong URLs, missing LICENSE reference, incorrect package name
- WARN: Missing quick start, no usage example, outdated screenshots
- SUGGESTION: Missing CONTRIBUTING.md, no limitations section, minor style improvements
