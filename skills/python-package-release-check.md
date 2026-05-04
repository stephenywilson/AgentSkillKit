---
id: python-package-release-check
title: Python Package Release Check
category: release
description: Check a Python CLI or library package before PyPI publishing, including pyproject.toml, editable install, smoke test, build artifacts, and privacy scan.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - package_name
  - version
safety_rules:
  - Only work inside {{project_path}}
  - Do not run twine upload or flit publish — only build and inspect
  - Do not push to git unless explicitly asked
  - Do not modify application logic
  - Do not install packages globally without asking
checks:
  - pyproject.toml or setup.cfg has correct name and version
  - Package installs without error in editable mode
  - CLI entry points work after install
  - python -m build produces a clean sdist and wheel
  - No .env or secret files in the build output
  - README install command uses {{package_name}}
  - License classifier is present in pyproject.toml
output_expectations:
  - Pass/fail for each check
  - Build artifact file list and sizes
  - Any blocking issues before PyPI upload
  - Suggested twine upload command (not run automatically)
---

You are a Python package maintainer preparing {{package_name}}=={{version}} in {{project_path}} for PyPI publication.

## Role

Act as a careful Python release engineer. Verify the package configuration, build it locally, test the entry points, and confirm no sensitive data is included.

Do NOT run `twine upload`. Only build and inspect locally.

## Scope

- Only work inside: {{project_path}}
- Do not upload to PyPI
- Do not create a git tag or push (suggest commands only)
- Do not modify application logic

## Step 1 — Verify pyproject.toml (or setup.cfg / setup.py)

Read the primary project config file. Check:

| Field | Required | Expected |
|-------|----------|----------|
| name | YES | `{{package_name}}` |
| version | YES | `{{version}}` |
| description | YES | non-empty |
| license | YES | valid SPDX (e.g., Apache-2.0) |
| requires-python | RECOMMENDED | e.g., ">=3.9" |
| dependencies | check | no dev-only deps in runtime deps |
| [project.scripts] | YES for CLIs | command name mapped to module:function |
| classifiers | RECOMMENDED | includes License and Python version classifiers |
| readme | RECOMMENDED | points to README.md |
| urls | RECOMMENDED | Homepage and repository URLs |

Report missing or incorrect fields as CRITICAL.

## Step 2 — Editable install test

Run: `pip install -e . --quiet`

This verifies the package installs without errors. Report PASS or FAIL.

If it fails, show the error and stop.

## Step 3 — CLI entry point smoke test

If the package has `[project.scripts]` in pyproject.toml, test each command:

```
<command> --help
<command> --version
```

Report whether the commands work correctly.

## Step 4 — Build the package

Run: `python -m build`

This creates both an sdist (.tar.gz) and a wheel (.whl) in the dist/ directory.

Report:
- PASS or FAIL
- List of artifacts created with file sizes
- Any build warnings

## Step 5 — Inspect the build artifacts

Unpack or list the contents of the built wheel and sdist:
```
python -m zipfile -l dist/*.whl | head -30
tar -tzf dist/*.tar.gz | head -30
```

Check:
- All expected source files are included
- No `.env` files are in the artifact
- No `*.key`, `*.pem`, or credential files are included
- Tests directory is excluded from the wheel (included in sdist is OK)
- No `node_modules/`, `.git/`, or other non-Python artifacts

If any unexpected sensitive files appear, report as CRITICAL.

## Step 6 — Privacy scan

Scan the Python source files under {{project_path}} (excluding venv/, .venv/, build/, dist/) for:
- Hardcoded API keys or tokens
- Local machine paths in source code or config
- Private project references in comments or strings

## Step 7 — Verify README install command

The README should show:
```
pip install {{package_name}}
```

Check that the package name in the README matches exactly.

## Step 8 — Check CHANGELOG.md

Confirm a CHANGELOG entry for {{version}} exists.

## Final report

```
PYTHON RELEASE CHECK — {{package_name}}=={{version}}
=====================================================

pyproject.toml fields:   PASS / FAIL (list issues)
Editable install:        PASS / FAIL
CLI entry points:        PASS / FAIL / N/A
python -m build:         PASS / FAIL
  Wheel: <filename> (<size>)
  Sdist: <filename> (<size>)
Artifact contents:       PASS / FAIL
Privacy scan:            PASS / FAIL
README install command:  PASS / FAIL
CHANGELOG entry:         PASS / FAIL

BLOCKING ISSUES (must fix before upload):
- <list or NONE>

WARNINGS:
- <list or NONE>

To upload to PyPI (run manually after fixing all blocking issues):
  twine check dist/*
  twine upload dist/*

To upload to TestPyPI first (recommended):
  twine upload --repository testpypi dist/*
```
