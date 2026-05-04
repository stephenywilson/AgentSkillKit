# Usage Examples

## List all built-in skills

```
agent-skill-kit list
```

Example output:

```
ID                           CATEGORY       TITLE                          DESCRIPTION
─────────────────────────────────────────────────────────────────────────────────────────
readme-audit                 documentation  README Audit                   Audit a GitHub README for clarity...
github-release-polish        release        GitHub Release Polish          Prepare a repo for a clean GitHub...
security-privacy-scan        security       Security and Privacy Scan      Scan a repo for private paths, API...
ui-screenshot-audit          design         UI Screenshot Audit            Review UI screenshots and generate...
agent-safe-refactor          refactoring    Agent-Safe Refactor            Refactor within a strict scope...
repo-url-fix                 maintenance    Repo URL Fix                   Fix wrong clone URLs, repo refs...
changelog-update             release        Changelog Update               Update CHANGELOG.md and version...
npm-package-release-check    release        npm Package Release Check      Check a Node/TypeScript package...
python-package-release-check release        Python Package Release Check   Check a Python CLI or library...
cli-smoke-test               testing        CLI Smoke Test                 Generate or improve a smoke test...
open-source-launch           release        Open-Source Launch             Prepare a new open-source project...
docs-structure-review        documentation  Docs Structure Review          Review the docs folder structure...

12 built-in skills  ·  agent-skill-kit show <id>  ·  agent-skill-kit use <id>
```

---

## Preview a skill

```
agent-skill-kit show readme-audit
```

Shows the skill's title, category, variables, safety rules, checks, and a preview of the body prompt.

---

## Render a skill prompt

### Basic render (no variables)

```
agent-skill-kit use readme-audit
```

The CLI warns about missing variables and prints the body with placeholders intact.

### Render with variables

```
agent-skill-kit use readme-audit \
  --var project_path=/path/to/project \
  --var repo_url=https://github.com/example/myproject
```

The rendered prompt is printed to stdout. The metadata header (skill name, category, variables used) goes to stderr, so you can pipe just the prompt body to a file:

```
agent-skill-kit use readme-audit \
  --var project_path=/path/to/project \
  --var repo_url=https://github.com/example/myproject \
  > prompt.txt
```

---

## GitHub release workflow

Prepare a full GitHub release for version 0.2.0:

```
agent-skill-kit use github-release-polish \
  --var project_path=/path/to/project \
  --var repo_url=https://github.com/example/myproject \
  --var version=0.2.0
```

Rendered prompt snippet (partial):

```
You are a senior developer preparing /path/to/project for a clean public GitHub
release at version 0.2.0.

The target repository URL is https://github.com/example/myproject.

## Role

Act as a release engineer doing a final pre-release checklist. Your job is to
ensure the release is clean, consistent, and does not leak private information.

## Scope

- Only work inside: /path/to/project
- Do not create a Git tag or push unless I explicitly ask after your report
- Do not publish to any package registry
...
```

---

## Security scan before open-sourcing

```
agent-skill-kit use security-privacy-scan \
  --var project_path=/path/to/project
```

---

## npm publish checklist

```
agent-skill-kit use npm-package-release-check \
  --var project_path=/path/to/project \
  --var package_name=my-cli-tool \
  --var version=1.0.0
```

---

## Safe refactoring

Suppose you want to refactor the authentication module without breaking anything:

```
agent-skill-kit use agent-safe-refactor \
  --var project_path=/path/to/project \
  --var target_files="src/auth.ts,src/middleware/auth.ts" \
  --var refactor_goal="Extract the token validation logic into a separate pure function"
```

---

## Validate all built-in skills

```
agent-skill-kit validate
```

Checks every skill file for required fields, body length, variable consistency, and privacy/secret patterns.

---

## Initialize in a project

```
cd /path/to/my-project
agent-skill-kit init
agent-skill-kit init --with-examples   # also copies a starter skill template
agent-skill-kit init --force           # overwrite existing config
```

Creates `.agent-skill-kit/` with `config.json`, `skills/`, `workflows/`, and `rules/` directories.
