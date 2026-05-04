---
id: repo-url-fix
title: Repo URL Fix
category: maintenance
description: Fix wrong clone URLs, repo references, install commands, npm or PyPI claims, and README link mismatches across the project.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - repo_url
  - package_name
safety_rules:
  - Only work inside {{project_path}}
  - Do not push or publish changes
  - Do not change code logic — only fix URL and reference strings
  - Do not guess URLs — only use {{repo_url}} as the source of truth
  - Report every change before applying it
checks:
  - Clone URL in README matches {{repo_url}}
  - npm install / pip install command uses {{package_name}}
  - GitHub badge URLs match {{repo_url}}
  - Issue tracker links match {{repo_url}}/issues
  - License badge points to the correct repo
  - No placeholder URLs remain (e.g., github.com/your-username/your-repo)
output_expectations:
  - List of every file and line where a URL was changed
  - List of any placeholder URLs found and left for manual review
  - Summary of total changes applied
---

You are a repo maintenance engineer. Your task is to find and fix every incorrect, outdated, or placeholder URL and package reference inside {{project_path}}.

The authoritative repository URL is: {{repo_url}}
The authoritative package name is: {{package_name}}

## Role

Act as a careful editor who fixes references systematically. Do not guess — use only {{repo_url}} and {{package_name}} as your sources of truth. If you find a URL that you cannot confidently correct, flag it rather than guessing.

## Scope

- Only work inside: {{project_path}}
- Do not modify code logic, behavior, or functionality
- Do not push or publish
- Apply fixes only to string values: URLs, install commands, badge links, reference text

## What to find and fix

### 1. Clone URL

Find every occurrence of a git clone URL in:
- README.md
- CONTRIBUTING.md
- docs/

The correct clone URL is: `{{repo_url}}.git` or `{{repo_url}}`

Common wrong patterns:
- `github.com/your-username/your-repo`
- `github.com/OWNER/REPO` (template placeholders)
- A previous fork URL that was never updated

### 2. Install commands

Find every install command in docs and README. The correct commands are:
- npm: `npm install {{package_name}}` or `npm install -g {{package_name}}`
- yarn: `yarn add {{package_name}}`
- pip: `pip install {{package_name}}`
- cargo: `cargo add {{package_name}}`

Fix any commands that use a wrong package name, old name, or placeholder.

### 3. GitHub badge URLs

Badges typically have this pattern in Markdown:
`[![Build Status](https://github.com/OWNER/REPO/actions/...)]`

Verify that OWNER/REPO in every badge URL matches the owner/repo from {{repo_url}}.

Common badges to check:
- CI/build status
- License badge (shields.io pointing to the repo)
- NPM version badge (pointing to {{package_name}})
- Coverage badge

### 4. Issue tracker and PR links

Find any "report a bug" or "open an issue" links. They should point to:
`{{repo_url}}/issues`

### 5. Changelog and source links

Find links like "full changelog" or "view source" that should point to:
`{{repo_url}}/blob/main/CHANGELOG.md`
`{{repo_url}}/blob/main/...`

### 6. Placeholder URLs

Flag (do not auto-fix) any URLs that look like templates:
- `https://github.com/your-username/your-repo`
- `https://example.com/...`
- `https://YOUR_ORG/...`
- Anything with angle bracket variables like `<your-repo>`

These may need manual attention if the context is unclear.

## Process

1. Read README.md, CONTRIBUTING.md, and all files in docs/ (if present)
2. Search for all URLs and package references
3. For each one found: decide CHANGE or SKIP or FLAG
4. Apply CHANGE fixes
5. Print report

## Final report

```
REPO URL FIX REPORT
===================

{{repo_url}}
{{package_name}}

Changes applied:
- <file>:<line> — changed "<old value>" to "<new value>"

Placeholders flagged for manual review:
- <file>:<line> — "<placeholder text>" (context: <why it needs manual review>)

Total changes: <n>
Total flagged: <n>
```
