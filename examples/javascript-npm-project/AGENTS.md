# AGENTS.md — JavaScript / npm Project

This file provides instructions for any AI coding agent working in this repository.
Read it fully before making any changes.

---

## Project context

This is a JavaScript or TypeScript npm package. It uses Node.js and is published (or will be published) to the npm registry.

**Package:** `<package-name>`
**Main entry:** `<src/index.ts or dist/index.js>`
**CLI:** `<command-name>` (if CLI package)

---

## Safety rules

1. Only work inside this project directory.
2. Do not run `npm publish` under any circumstances.
3. Do not push to remote unless explicitly instructed.
4. Do not add new dependencies without asking — check if a built-in Node.js module or existing dependency covers the need first.
5. Do not delete tests.
6. Do not write private local paths (e.g., `/Users/<name>`) in any committed file.
7. Do not commit `.env` files, API keys, or secrets.

---

## File editing rules

- TypeScript source lives in `src/`. After editing, run `npm run build`.
- Tests live in `tests/` or `src/**/*.test.ts`. Run with `npm test`.
- `dist/` is auto-generated — do not edit it directly.
- `package-lock.json` must be kept in sync — run `npm install` after changing `package.json` dependencies.
- The `.gitignore` must cover `node_modules/`, `dist/`, `.env*`.

---

## Validation commands

Run these before any commit:

```bash
npm run build        # must succeed with no TypeScript errors
npm test             # must pass
npm pack --dry-run   # verify the package tarball looks correct
```

---

## Release checklist

Before bumping the version:

1. `npm run build` — clean
2. `npm test` — passing
3. `package.json` version matches `CHANGELOG.md` entry
4. `npm pack --dry-run` — no leaked secrets, no `node_modules/`, `dist/` included
5. `README.md` install command uses the correct package name
6. No `API_KEY=`, no `/Users/<name>` in committed files

---

## Final report format

```
TASK REPORT
===========

Plan: <what you set out to do>

Files inspected:
- <list>

Changes made:
- <file>: <one-line summary>

Commands run:
- <command>: PASS / FAIL

Results: <summary>

Remaining risks: <anything to verify>
```
