# AgentSkillKit — Generic AGENTS.md Adapter

## What is AGENTS.md?

`AGENTS.md` is a project-level instruction file that AI coding agents read to understand the rules, context, and constraints of a project. It is similar in concept to `CLAUDE.md` for Claude Code, but used by agents that follow the AGENTS.md convention (e.g., Codex with OpenAI's agent runtime, community agent frameworks).

## How to use skills with AGENTS.md

Skills rendered from AgentSkillKit can be embedded directly into a project's `AGENTS.md` to give any compatible agent the same structured workflow instructions.

## Workflow

1. **Initialize** in your project:

   ```bash
   cd /path/to/your-project
   agent-skill-kit init
   ```

2. **Render a skill** to use as a persistent project instruction:

   ```bash
   agent-skill-kit use repo-public-release-audit \
     --var project_path=. \
     --var repo_url=https://github.com/user/repo \
     >> AGENTS.md
   ```

3. Any agent that reads `AGENTS.md` will now apply the skill workflow automatically when working on that project.

## Recommended AGENTS.md structure

```markdown
# AGENTS.md

## Project context
<brief description of the project>

## Safety rules
- Only work inside <project root>
- Do not push or publish unless instructed
- Do not add new dependencies without asking

## Current task instruction
<paste rendered skill here>
```

## Example: full project AGENTS.md

See the [examples/](../../examples/) directory for complete templates:

- [JavaScript / npm project](../../examples/javascript-npm-project/AGENTS.md)
- [Python CLI project](../../examples/python-cli-project/AGENTS.md)
- [Chrome extension project](../../examples/chrome-extension-project/AGENTS.md)
- [Open-source launch](../../examples/open-source-launch/AGENTS.md)

## Creating a custom skill for AGENTS.md

If you need a project-specific skill:

1. Place it in `.agent-skill-kit/skills/my-skill.md`
2. Render it: `agent-skill-kit use my-skill --var project_path=. >> AGENTS.md`
3. It will be available to any agent reading the project's `AGENTS.md`

## Limitations

- AGENTS.md is read at agent session start; changes during a session may not take effect until the next session.
- Agents vary in how strictly they follow AGENTS.md — always review proposed changes before accepting.
- Do not put sensitive variable values (real API keys, real paths) in `AGENTS.md` if the file is committed to a public repo.
