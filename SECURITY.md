# Security Policy

## Design principles

AgentSkillKit is local-first by design. The following properties hold for the CLI itself:

- **No external network calls.** AgentSkillKit does not make HTTP requests, contact any API, or send telemetry.
- **No `.env` reading.** AgentSkillKit does not intentionally read `.env` files or any other environment file. The CLI reads only:
  - Built-in skill files in `skills/` inside the package
  - Local skill files in `.agent-skill-kit/skills/` in the user's project
  - The user's `process.cwd()` when running `init`
- **No code execution from skills.** Skills are Markdown files with text content. They are rendered as prompts, not executed. Variable substitution is plain string replacement — no template engine with code-eval semantics.
- **No data collection.** AgentSkillKit does not log usage, send analytics, or store any user data outside the project's own filesystem.

## Skill content guidelines

Because skills are rendered as prompts you copy into AI coding agents, please follow these guidelines:

- **Do not put secrets in skills.** API keys, passwords, tokens, and credentials should never be hardcoded in any skill (built-in or local). The included `security-privacy-scan` skill and the `validate` command both check for common secret patterns.
- **Review variable values before sharing.** When you render a skill with `agent-skill-kit use --var key=value`, the values are substituted into the output. If you pipe the output to a file, post it to a chat, or share it publicly, double-check that no sensitive values were injected.
- **Be cautious with file paths in `--var`.** A path you pass via `--var project_path=...` ends up in the rendered prompt. Avoid paths that reveal personal information unless you intend to.

## Reporting a vulnerability

If you find a security issue, please **do not open a public GitHub issue**. Instead:

1. Open a private security advisory at `https://github.com/stephenywilson/AgentSkillKit/security/advisories/new`
2. Or contact the maintainers privately through the contact information in the repository

When reporting, please include:

- A description of the issue
- Steps to reproduce
- AgentSkillKit version (`agent-skill-kit --version`)
- Affected components (CLI, a specific skill, etc.)
- Suggested mitigation if you have one

We aim to acknowledge security reports within a reasonable timeframe and to publish a fix or mitigation as soon as practical.

## Supported versions

| Version | Supported |
|---------|-----------|
| 0.1.x   | ✓         |

Older pre-release versions are not supported. If you are on an older release, please update to the latest 0.1.x.

## What is out of scope

The following are explicitly NOT in scope for this security policy:

- Behavior of AI coding agents (Claude Code, Codex, Cursor, etc.) when given a rendered prompt — that is governed by each agent's own safety model
- Anything the user types into a custom local skill — local skills are the user's own content
- Risks from third-party dependencies (`commander`, `chalk`) — these are tracked upstream

## Defense-in-depth recommendations

For users running AgentSkillKit in CI or automated pipelines:

- Pin the version in `package.json`
- Run `agent-skill-kit validate` before using any new or updated skill
- Review the rendered output of `agent-skill-kit use` before passing it to an automated agent
- Treat local skill files (`.agent-skill-kit/skills/*.md`) like any other code — review them in PRs
