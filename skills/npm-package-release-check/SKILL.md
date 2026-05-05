---
name: npm Package Release Check
description: Pre-publish verification for Node.js and TypeScript packages. Checks package.json fields, TypeScript build, bin entry points, npm pack dry-run output, and privacy.
---

# npm Package Release Check

## When to use

Use immediately before running `npm publish`. This is the final gate before a package appears on the npm registry.

## When not to use

- For Python packages — use `python-package-release-check` instead.
- For checking repository files before a GitHub release (not npm) — use `repo-public-release-audit` or `github-release-polish` instead.

## Required workflow

Work only inside `{{project_path}}`. Do NOT run `npm publish` at any point during this skill.

### Step 1 — Verify package.json fields

Read `package.json`. Check each field:

| Field | Required | Expected |
|---|---|---|
| `name` | YES | `{{package_name}}` |
| `version` | YES | `{{version}}` |
| `description` | YES | non-empty string |
| `license` | YES | valid SPDX (e.g., Apache-2.0, MIT) |
| `main` or `exports` | YES for libraries | compiled entry file |
| `bin` | YES for CLIs | maps command name to compiled file |
| `files` | YES | array that includes `dist/` |
| `repository` | RECOMMENDED | `{ type: "git", url: "..." }` |
| `engines` | RECOMMENDED | `{ "node": ">=18" }` |
| `private` | MUST NOT BE true | if true, npm will refuse to publish |

### Step 2 — Run TypeScript build

Run: `npm run build`

Report PASS or FAIL. If FAIL, show the first 10 lines of the error and stop.

### Step 3 — Verify bin entry points (if CLI package)

If `bin` exists in `package.json`:
- Confirm the referenced file exists in `dist/`
- Confirm the file starts with `#!/usr/bin/env node`
- Check the file is executable: `ls -la <bin-file>`

If not executable, run: `chmod +x <bin-file>` or add a `postbuild` script.

### Step 4 — Run npm pack --dry-run

Run: `npm pack --dry-run`

Review the file list. Check:
- `dist/` is included
- `README.md`, `LICENSE`, `CHANGELOG.md` are included
- No `.env` files appear
- No `node_modules/` appears
- No source `*.ts` files appear if not intentional
- Total package size is reasonable (flag if > 5 MB)

### Step 5 — Privacy scan on dist/

Scan all files in `dist/` for:
- Hardcoded API keys or tokens
- Local machine paths (e.g., `/Users/`)
- References to private internal projects

### Step 6 — Smoke test the CLI (if applicable)

```bash
node dist/cli.js --help
node dist/cli.js --version
```

Confirm output is correct.

## Verification checklist

- [ ] `package.json` name is `{{package_name}}`
- [ ] `package.json` version is `{{version}}`
- [ ] `private` field is absent or `false`
- [ ] `license` field is present
- [ ] `files` array includes `dist/`
- [ ] TypeScript build succeeds
- [ ] Bin file exists, has shebang, is executable
- [ ] `npm pack --dry-run` shows no leaked secrets or private files
- [ ] `dist/` privacy scan is clean
- [ ] CLI `--help` and `--version` work

## Final report format

```
NPM RELEASE CHECK — {{package_name}}@{{version}}
=================================================

package.json fields:     PASS / FAIL
TypeScript build:        PASS / FAIL
Bin entry points:        PASS / FAIL / N/A
npm pack --dry-run:
  Files: <n>
  Size: <size>
  Unexpected files: NONE / <list>
Privacy scan:            PASS / FAIL
CLI smoke test:          PASS / FAIL / N/A

BLOCKING ISSUES (fix before publish):
- <list or NONE>

To publish (run manually after fixing all blocking issues):
  npm publish --access public
```

## 中文摘要

**npm 包发布前检查**

在执行 `npm publish` 之前使用。检查项目：`package.json` 字段完整性（name、version、license、files、bin）、TypeScript 编译、bin 可执行性、`npm pack --dry-run` 产物内容（无密钥、无私有路径）以及 CLI smoke test。发现 BLOCKING 问题必须修复后才能发布，本技能不会自动执行 `npm publish`。
