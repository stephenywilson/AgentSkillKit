# AGENTS.md — Open-Source Launch

This file provides instructions for any AI coding agent helping prepare this project for its first public GitHub release.
Read it fully before making any changes.

---

## Project context

This project is being prepared for public release on GitHub. It is currently private or unreleased.

**Repository:** `<https://github.com/user/repo>`
**Package:** `<package-name>`
**Version:** `<0.1.0>`
**License:** `<Apache-2.0 / MIT / other>`

---

## Safety rules

1. Only work inside this project directory.
2. Do not change the repository visibility (private → public) — that is a manual action.
3. Do not push to remote unless explicitly instructed.
4. Do not publish to npm, PyPI, or any registry.
5. Do not create a GitHub release or tag without explicit instruction.
6. Do not add new features — the goal is to prepare the current state for release, not expand scope.
7. Do not delete any existing files without asking.
8. Do not write private local paths or secrets in any file.

---

## Launch preparation checklist

### Security (must complete first)

- [ ] No `.env` files tracked by git (`git ls-files | grep "\.env"`)
- [ ] No hardcoded API keys, tokens, or passwords in source
- [ ] No local machine paths (`/Users/<name>`) in committed files
- [ ] `.gitignore` covers `.env*`, `*.key`, `*.pem`, `node_modules/`, `dist/`

### Documentation

- [ ] `README.md` has title, description, and install instructions
- [ ] `README.md` clone URL is `<https://github.com/user/repo>`
- [ ] `LICENSE` file exists
- [ ] `CHANGELOG.md` has a release entry for version `<0.1.0>`
- [ ] `CONTRIBUTING.md` explains how to set up and contribute
- [ ] `SECURITY.md` explains how to report vulnerabilities

### Code quality

- [ ] Build passes (`npm run build` or `python -m build`)
- [ ] Tests pass (`npm test` or `pytest`)
- [ ] Version in manifest matches `CHANGELOG.md`
- [ ] No placeholder text in README (`YOUR_REPO`, `TODO`, `[placeholder]`)

### Packaging (if applicable)

- [ ] `npm pack --dry-run` or `twine check dist/*` passes
- [ ] No dev/private files in the package artifact

---

## Validation commands

```bash
# Security scan
git ls-files | grep -E "\.(env|key|pem)$"
grep -r "API_KEY=" --include="*.ts" --include="*.py" --include="*.js" .

# Build and test
npm run build && npm test      # Node project
python -m build && python -m pytest  # Python project

# Package check
npm pack --dry-run              # Node
twine check dist/*              # Python
```

---

## Final report format

When the launch preparation is complete:

```
LAUNCH PREPARATION REPORT
==========================

Project: <repo>
Version: <version>

Security: PASS / FAIL (list critical issues)
Documentation: PASS / FAIL (list missing files)
Code quality: PASS / FAIL (list failures)
Packaging: PASS / FAIL / N/A

Files created or modified:
- <list>

Ready for public release: YES / NO

Next manual steps:
1. Review this report
2. git commit -m "Prepare v<version> for public release"
3. git push origin main
4. Create GitHub release at <repo>/releases/new
5. Change repository visibility to public
```
