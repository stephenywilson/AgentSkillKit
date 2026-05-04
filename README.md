# AgentSkillKit by Catalayer

**Reusable task packs and workflow skills for AI coding agents.**

AgentSkillKit is a CLI and skill-pack library for Claude Code, Codex, Cursor, and other AI coding agents. It turns repeatable development workflows into structured, copy-paste-ready task packs for README audits, GitHub releases, security scans, UI reviews, safe refactors, and open-source project polish.

It is not another prompt dump. It is a practical workflow kit for agent-assisted development.

---

## What is AgentSkillKit?

AgentSkillKit gives you a library of high-quality, structured task prompts — called **skills** — that you can render and copy into any AI coding agent with a single command.

Each skill is a Markdown file with:
- A clear role and scope for the agent
- Step-by-step instructions
- Explicit safety boundaries (what NOT to do)
- Variable substitution (`{{project_path}}`, `{{version}}`, etc.)
- A structured output format so you know exactly what to expect

---

## Why I built this

When working with Claude Code, Codex, or Cursor, I kept rewriting the same task instructions from scratch — "check the README before publishing", "scan for secrets before open-sourcing", "only refactor these files and don't touch anything else."

AgentSkillKit captures these patterns as reusable, parameterized skills that anyone can use and extend.

---

## How it works

1. Browse built-in skills with `agent-skill-kit list`
2. Preview a skill with `agent-skill-kit show <skill>`
3. Render a skill with your project variables: `agent-skill-kit use <skill> --var key=value`
4. Copy the output into your AI coding agent (Claude Code, Codex, Cursor, etc.)
5. The agent follows precise, scoped instructions and produces a structured report

---

## AgentSkillKit vs RepoBlackbox

| Tool | Purpose | When to use |
|------|---------|-------------|
| **AgentSkillKit** | Structured task prompts for AI agents | Before the agent runs |
| **RepoBlackbox** | Repository snapshots, audits, and change reports | Before and after the agent runs |

- **AgentSkillKit** creates reusable task prompts and workflows for AI coding agents.
- **RepoBlackbox** snapshots, audits, and reports on repository changes.

They are complementary tools. AgentSkillKit helps you tell the agent what to do. RepoBlackbox helps you verify what it actually did.

See [docs/relation-to-repoblackbox.md](docs/relation-to-repoblackbox.md) for the full comparison.

---

## Quick Start

AgentSkillKit is **currently install-from-source only**. It is not yet published to npm — that will come after additional stabilization.

```bash
git clone https://github.com/stephenywilson/AgentSkillKit
cd AgentSkillKit
npm install
npm run build
npm link
agent-skill-kit --help
```

---

## Commands

### `agent-skill-kit init`

Initialize AgentSkillKit in your current project.

```bash
agent-skill-kit init             # creates config + example local skill
agent-skill-kit init --force     # overwrite existing config and example
```

Creates `.agent-skill-kit/` with `config.json`, `skills/`, `workflows/`, `rules/`, and a starter `skills/example-custom-skill.md` you can copy and edit.

---

### `agent-skill-kit list`

List all built-in skills.

```bash
agent-skill-kit list
```

---

### `agent-skill-kit show <skill>`

Show skill metadata, safety rules, checks, and a body preview.

```bash
agent-skill-kit show readme-audit
agent-skill-kit show github-release-polish
```

---

### `agent-skill-kit use <skill>`

Render a skill as a copy-paste-ready prompt. Use `--var` to inject values.

```bash
agent-skill-kit use github-release-polish \
  --var project_path=/path/to/repo \
  --var repo_url=https://github.com/user/repo \
  --var version=0.1.0
```

The rendered body goes to stdout. Metadata (skill name, variables used) goes to stderr — so you can pipe the body to a file:

```bash
agent-skill-kit use readme-audit \
  --var project_path=/path/to/project \
  --var repo_url=https://github.com/user/repo \
  > prompt.txt
```

---

### `agent-skill-kit validate`

Validate all built-in skill files for correctness and privacy.

```bash
agent-skill-kit validate
```

Checks: required frontmatter fields, body length, variable declarations, no private paths, no secrets.

---

## Built-in Skills

| ID | Category | Purpose |
|----|----------|---------|
| `readme-audit` | documentation | Audit README for clarity, install instructions, URLs, screenshots, license consistency |
| `github-release-polish` | release | Final release checklist: tests, privacy scan, changelog, tag |
| `security-privacy-scan` | security | Scan for secrets, .env files, local paths, private project references |
| `ui-screenshot-audit` | design | Review screenshots and generate precise UX improvement instructions |
| `agent-safe-refactor` | refactoring | Strict-scope refactor: preserve behavior, report every file changed |
| `repo-url-fix` | maintenance | Fix clone URLs, install commands, badge links, and README references |
| `changelog-update` | release | Update CHANGELOG.md and version fields consistently after a release |
| `npm-package-release-check` | release | Verify package.json, build, bin, files, dry-run output before npm publish |
| `python-package-release-check` | release | Verify pyproject.toml, build, wheel, entry points before PyPI upload |
| `cli-smoke-test` | testing | Generate or improve a CLI smoke test covering core commands and flags |
| `open-source-launch` | release | Full launch checklist: README, LICENSE, CHANGELOG, CONTRIBUTING, SECURITY |
| `docs-structure-review` | documentation | Review docs structure and identify missing architecture, API, example docs |

---

## Local Custom Skills

In addition to the 12 built-in skills, you can add your own local custom skills under `.agent-skill-kit/skills/` in any project.

```bash
cd /path/to/your-project
agent-skill-kit init
agent-skill-kit list
agent-skill-kit show example-custom-skill
agent-skill-kit use example-custom-skill --var project_path=/path/to/your-project
```

Local skills:

- Show up in `list` alongside built-in skills, marked with `local` in the SOURCE column
- Work the same way with `show`, `use`, and `validate`
- Override built-in skills if they share an `id` (a warning is printed)
- Are validated by `agent-skill-kit validate` if `.agent-skill-kit/skills/` exists; if not, only built-ins are validated and the command does not fail

See [docs/custom-skills.md](docs/custom-skills.md) for the full guide.

---

## Skill Format

Each skill is a Markdown file with YAML frontmatter:

```
---
id: my-skill
title: My Skill
category: documentation
description: One-line description.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - version
safety_rules:
  - Only work inside {{project_path}}
  - Do not push unless explicitly asked
checks:
  - Version is correct in all manifest files
output_expectations:
  - Pass/fail for each check
  - List of files modified
---

You are a <role>. Your task is to ...
```

See [docs/skill-format.md](docs/skill-format.md) for the full format reference.

---

## Example Usage

```bash
# List skills
agent-skill-kit list

# Preview a skill
agent-skill-kit show github-release-polish

# Render a full prompt with variables
agent-skill-kit use github-release-polish \
  --var project_path=/path/to/repo \
  --var repo_url=https://github.com/user/repo \
  --var version=0.1.0
```

For more examples see [docs/examples.md](docs/examples.md).

---

## Writing Your Own Skills

1. Run `agent-skill-kit init` — this creates `.agent-skill-kit/skills/example-custom-skill.md`
2. Copy the example to a new file: `.agent-skill-kit/skills/my-skill.md`
3. Edit the frontmatter and body
4. Run `agent-skill-kit validate` to check your skill
5. Render it: `agent-skill-kit use my-skill --var project_path=/path/to/project`

See [docs/writing-skills.md](docs/writing-skills.md) for the full guide and [docs/custom-skills.md](docs/custom-skills.md) for how local skills interact with built-ins.

---

## Safety Principles

Every built-in skill follows these principles:

- **Scope boundaries**: every skill specifies exactly which files and directories the agent may touch
- **No auto-publish**: skills that involve publishing always print the command, never run it
- **No feature additions**: task-specific skills do not add features beyond their stated goal
- **Report before act**: skills instruct agents to list changes before or as they apply them
- **Privacy-first**: validate checks all built-in skills for private paths and secrets

---

## Roadmap

- [ ] Custom skill loading from `.agent-skill-kit/skills/`
- [ ] Workflow chains: run multiple skills in sequence
- [ ] `agent-skill-kit new <skill>` — interactive skill scaffolder
- [ ] npm package release (after stabilization)
- [ ] CI integration: validate skills in GitHub Actions
- [ ] Community skill registry

---

## License

Apache-2.0 — see [LICENSE](LICENSE) for details.

© 2024-2026 Catalayer AI
