# Skill Format Reference

Every skill in AgentSkillKit is a Markdown file with a YAML frontmatter block followed by a body prompt.

## File location

Built-in skills live in the `skills/` directory at the package root. Local custom skills live in `.agent-skill-kit/skills/` inside your project (created by `agent-skill-kit init`).

Both use the exact same format described on this page. See [custom-skills.md](custom-skills.md) for how local and built-in skills interact (override behavior, validation, etc.).

## Frontmatter

The frontmatter is enclosed in `---` delimiters at the top of the file.

```
---
id: my-skill-id
title: My Skill Title
category: documentation
description: One-line description of what this skill does.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - version
safety_rules:
  - Only work inside {{project_path}}
  - Do not push unless explicitly asked
checks:
  - Version is correct in all manifest files
  - No secrets in tracked files
output_expectations:
  - Pass/fail for each check
  - List of files modified
---
```

### Required fields

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique kebab-case identifier. Must match the filename (e.g., `my-skill-id.md`) |
| `title` | string | Human-readable title shown in `list` and `show` |
| `category` | string | One of: `release`, `documentation`, `security`, `refactoring`, `testing`, `maintenance`, `design` |
| `description` | string | One-line description shown in the skill list |
| `targets` | string | Comma-separated list of compatible agents |
| `variables` | list | Variable names that can be injected with `--var` |

### Optional fields

| Field | Type | Description |
|-------|------|-------------|
| `safety_rules` | list | Constraints shown in `show` and embedded in the body |
| `checks` | list | Checklist items shown in `show` |
| `output_expectations` | list | What the agent should produce |

## Body

The body is everything after the closing `---` delimiter. It is the actual prompt that gets rendered and passed to the AI coding agent.

The body should:
- Set a clear role for the agent
- Define a strict scope (what files/directories it may touch)
- List checks to perform, in order
- Specify the expected output format

## Variables

Variables use double-brace syntax: `{{variable_name}}`

When a user runs:
```
agent-skill-kit use my-skill --var project_path=/path/to/project --var version=1.0.0
```

The CLI replaces `{{project_path}}` and `{{version}}` throughout the body before printing.

Undeclared variables in the body (not listed in the frontmatter `variables` field) will be flagged by `agent-skill-kit validate`.

If a declared variable is not provided via `--var`, the CLI warns and leaves the placeholder visible so the user knows what to fill in.

## Categories

| Category | Use for |
|----------|---------|
| `release` | Pre-release checks, changelog, tagging, packaging |
| `documentation` | README audits, docs reviews, writing guides |
| `security` | Privacy scans, secret detection, vulnerability checks |
| `refactoring` | Safe refactors, renaming, code reorganization |
| `testing` | Smoke tests, test generation, coverage checks |
| `maintenance` | URL fixes, dependency updates, cleanup tasks |
| `design` | UI/UX reviews, screenshot audits, accessibility |

## Example skill file

See `skills/readme-audit.md` for a complete example with all fields and a detailed body prompt.
