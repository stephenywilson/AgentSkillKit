# Local Custom Skills

AgentSkillKit ships with 12 built-in skills, but you can also create your own local skills that live inside your project.

## Where local skills live

```
your-project/
└── .agent-skill-kit/
    └── skills/
        └── *.md
```

Local skills are loaded from `.agent-skill-kit/skills/` relative to the directory you run `agent-skill-kit` from (i.e., `process.cwd()`).

## Quick start

```bash
cd /path/to/your-project
agent-skill-kit init
```

This creates:

- `.agent-skill-kit/config.json`
- `.agent-skill-kit/skills/` (with `example-custom-skill.md` as a starter)
- `.agent-skill-kit/workflows/`
- `.agent-skill-kit/rules/`

After init, run `agent-skill-kit list` to see your local skill alongside the built-ins:

```
ID                       SOURCE   CATEGORY       TITLE                    DESCRIPTION
example-custom-skill     local    documentation  Example Custom Skill     Example local custom skill — copy...
github-release-polish    builtin  release        GitHub Release Polish    Prepare a repo for a clean...
...
```

## Creating a new local skill

1. Copy the starter file to a new name:

   ```bash
   cp .agent-skill-kit/skills/example-custom-skill.md \
      .agent-skill-kit/skills/my-skill.md
   ```

2. Edit the frontmatter — change `id`, `title`, `category`, `description`, `variables`.

3. Replace the body with your own task instructions for the AI coding agent.

4. Validate the skill:

   ```bash
   agent-skill-kit validate
   ```

5. Render it with sample variables:

   ```bash
   agent-skill-kit use my-skill --var project_path=/path/to/project
   ```

## Required frontmatter

Local skills use the exact same frontmatter format as built-in skills (see [skill-format.md](skill-format.md) for the full reference):

```
---
id: my-skill
title: My Skill
category: documentation
description: One-line description of what this skill does.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - version
safety_rules:
  - Only work inside {{project_path}}
checks:
  - Specific check item
output_expectations:
  - Pass/fail per check
---

[body — your prompt for the AI coding agent]
```

Required fields:

- `id` — must match the filename (without `.md`)
- `title`
- `category`
- `description`
- `targets`

Optional but recommended:

- `variables`
- `safety_rules`
- `checks`
- `output_expectations`

## How variables work

Variables in the body use double-brace syntax:

```
You are a release engineer working inside {{project_path}} on version {{version}}.
```

When the user runs:

```bash
agent-skill-kit use my-skill --var project_path=/tmp/foo --var version=1.2.3
```

…the CLI substitutes the values:

```
You are a release engineer working inside /tmp/foo on version 1.2.3.
```

Rules:

- All variables used in the body must be declared in the `variables` frontmatter list (`validate` enforces this)
- Variables are plain string substitution — no expressions or conditionals
- Missing variables (declared but not provided via `--var`) leave the placeholder visible and trigger a warning

## Validating local skills

```bash
agent-skill-kit validate
```

Validates both built-in and local skills. If `.agent-skill-kit/skills/` does not exist or is empty, only built-in skills are validated and the command does not fail.

The validator checks:

- Required frontmatter fields are present
- Body is at least 100 characters
- Every `{{variable}}` used in the body is declared in `variables`
- No private user paths (e.g., `/Users/<name>`, `/home/<name>`)
- No common secret patterns (API keys, tokens, etc.)

## Local skills override built-in skills

If you create a local skill with the same `id` as a built-in skill, the local version is used and a warning is printed:

```
⚠ local skill overrides built-in skill: github-release-polish
```

This is useful when you want to customize a built-in skill for your project — copy it from the AgentSkillKit repo, place it in `.agent-skill-kit/skills/`, modify it, and your version will be used everywhere.

## How local skills interact with built-in skills

| Action | Behavior |
|--------|----------|
| `list` | Shows both, with a `SOURCE` column. Local overrides are flagged. |
| `show <id>` | Shows the local skill if one with that id exists, otherwise the built-in. |
| `use <id>` | Uses the local skill if one with that id exists, otherwise the built-in. |
| `validate` | Validates both built-in and local skills. |

## Recommendations

- **Commit `.agent-skill-kit/skills/` to git** so your team shares the same custom skills.
- **Use `validate` in CI** to prevent broken or unsafe local skills from being merged.
- **Keep local skills small and focused.** A skill that does one thing well is easier to maintain than a skill that does five things.
- **Treat local skills as code.** Review them in PRs the same way you would review a script or config file.
