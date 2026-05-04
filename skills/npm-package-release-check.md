---
id: npm-package-release-check
title: npm Package Release Check
category: release
description: Check a Node or TypeScript package before npm publishing, including build verification, package.json fields, privacy scan, and dry-run output review.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - package_name
  - version
safety_rules:
  - Only work inside {{project_path}}
  - Do not run npm publish — only npm pack --dry-run
  - Do not push to git unless explicitly asked
  - Do not modify source code logic
  - Do not add or remove dependencies without asking
checks:
  - TypeScript compiles without errors
  - package.json has name, version, description, main/module, bin, files, license, repository
  - bin entry points to the correct built file
  - files array includes dist/ and necessary assets
  - private field is absent or false
  - npm pack --dry-run output looks correct
  - No .env or secret files in the packed output
  - README install command matches {{package_name}}
output_expectations:
  - Pass/fail for each check
  - npm pack --dry-run output summary
  - List of files that would be published
  - Any blocking issues that must be fixed before publish
---

You are a Node.js package maintainer preparing {{package_name}}@{{version}} in {{project_path}} for npm publication.

## Role

Act as a careful npm release engineer. Your job is to ensure the package is correctly configured, builds cleanly, and does not accidentally include private files or credentials.

Do NOT run `npm publish`. Only run `npm pack --dry-run` to simulate what would be published.

## Scope

- Only work inside: {{project_path}}
- Do not publish to npm
- Do not create a git tag or push (suggest commands only)
- Do not modify application logic

## Step 1 — Verify package.json fields

Read package.json and check each of these fields:

| Field | Required | Expected value |
|-------|----------|----------------|
| name | YES | `{{package_name}}` |
| version | YES | `{{version}}` |
| description | YES | non-empty string |
| license | YES | valid SPDX identifier (e.g., Apache-2.0, MIT) |
| main or exports | YES for libraries | path to compiled entry (e.g., ./dist/index.js) |
| bin | YES for CLIs | object mapping command name to ./dist/cli.js |
| files | YES | array that includes dist/ and any necessary assets |
| repository | RECOMMENDED | { type: "git", url: "..." } |
| keywords | RECOMMENDED | array of strings |
| engines | RECOMMENDED | { node: ">=18" } or similar |
| private | MUST BE ABSENT or false | if set to true, npm will refuse to publish |

Report any missing or incorrect fields as CRITICAL.

## Step 2 — Run the TypeScript build

Run: `npm run build` (or the build script configured in package.json)

Report PASS or FAIL. If FAIL, show the first error and stop.

## Step 3 — Verify bin entry points

If a `bin` field exists in package.json:
- Check that the file it points to actually exists in dist/
- Check that the file starts with `#!/usr/bin/env node`
- Check that the file is executable: `ls -la <bin-file>`

If the bin file is not executable, note: `chmod +x <bin-file>` (or add it as a postbuild step).

## Step 4 — Run npm pack --dry-run

Run: `npm pack --dry-run`

Review the output and check:
- All expected files are included (dist/, README.md, LICENSE, CHANGELOG.md)
- No unexpected files are included (.env, src/ TypeScript source if not needed, test files, internal scripts)
- The total package size is reasonable (flag if > 5MB uncompressed without good reason)

Look specifically for:
- `.env` files
- `*.key`, `*.pem` files
- Files with "secret" or "credential" in the name
- The full `src/` TypeScript source (only include if intentional)
- `node_modules/` (this must never appear)

## Step 5 — Privacy scan on the pack output

Scan all files in the dist/ directory for:
- Hardcoded API keys or tokens
- Local machine paths (e.g., /Users/...)
- References to private internal projects

## Step 6 — README install command

Confirm the README install command uses the correct package name:
- `npm install {{package_name}}` or `npm install -g {{package_name}}`

## Step 7 — Test the built CLI (if applicable)

If the package has a CLI bin entry, run:
```
node dist/cli.js --help
node dist/cli.js --version
```

Confirm the output looks correct.

## Final report

```
NPM RELEASE CHECK — {{package_name}}@{{version}}
=================================================

package.json fields:     PASS / FAIL (list issues)
TypeScript build:        PASS / FAIL
bin entry points:        PASS / FAIL / N/A
npm pack --dry-run:      PASS / FAIL
  Files included: <n>
  Package size: <size>
  Unexpected files: <list or NONE>
Privacy scan:            PASS / FAIL
README install command:  PASS / FAIL
CLI smoke test:          PASS / FAIL / N/A

BLOCKING ISSUES (must fix before publish):
- <list or NONE>

WARNINGS (should fix but not blocking):
- <list or NONE>

To publish (run manually after fixing all blocking issues):
  npm publish --access public
```
