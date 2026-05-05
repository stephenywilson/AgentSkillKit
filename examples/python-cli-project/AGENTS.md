# AGENTS.md — Python CLI Project

This file provides instructions for any AI coding agent working in this repository.
Read it fully before making any changes.

---

## Project context

This is a Python CLI tool. It uses `pyproject.toml` for packaging and is distributed via PyPI.

**Package:** `<package-name>`
**CLI entry point:** `<command-name>`
**Python requirement:** `>=3.9` (or as specified in `pyproject.toml`)
**Virtual environment:** `.venv/` (use `source .venv/bin/activate` before running)

---

## Safety rules

1. Only work inside this project directory.
2. Do not run `twine upload` or `flit publish` under any circumstances.
3. Do not push to remote unless explicitly instructed.
4. Do not install packages globally — use the project's virtual environment.
5. Do not delete tests.
6. Do not write private local paths in any committed file.
7. Do not commit `.env` files or secrets.
8. Do not pin dependency versions unnecessarily — use version ranges unless pinning is required for reproducibility.

---

## File editing rules

- Source lives in `src/<package>/` or `<package>/`.
- Tests live in `tests/`. Run with `python -m pytest`.
- `pyproject.toml` is the source of truth for version, metadata, and dependencies.
- `requirements.txt` (if present) is for development only — production deps live in `pyproject.toml`.
- `.venv/` is local and gitignored — do not reference it in committed files.

---

## Validation commands

```bash
pip install -e .                   # editable install to verify packaging
python -m pytest                   # tests must pass
python -m build                    # builds wheel and sdist
twine check dist/*                 # checks the built artifacts (does not upload)
<command-name> --help              # CLI must work after install
<command-name> --version           # must show the version from pyproject.toml
```

---

## Release checklist

Before uploading to PyPI:

1. `pyproject.toml` version is correct
2. `CHANGELOG.md` has an entry for this version
3. `python -m pytest` passes
4. `python -m build` succeeds
5. `twine check dist/*` passes
6. Built wheel contains no `.env`, no `tests/`, no `node_modules/`
7. `README.md` install command uses `pip install <package-name>`
8. No hardcoded credentials in source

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
