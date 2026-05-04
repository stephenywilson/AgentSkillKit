# GitHub Release Guide

Reference information for publishing AgentSkillKit on GitHub.

## Suggested repo description

```
Reusable task packs and workflow skills for Claude Code, Codex, Cursor, and AI coding agents.
```

## Suggested topics

```
ai-agent
ai-coding
claude-code
codex
cursor
developer-tools
cli
typescript
prompt-engineering
workflow
open-source
task-automation
```

## Release title format

```
AgentSkillKit v0.1.0 — Initial Release
```

For subsequent releases:

```
AgentSkillKit v0.2.0 — <one-line summary of main change>
```

## Release notes template

```markdown
## AgentSkillKit v0.1.0

First public release.

### What's included

- 12 built-in skills for README audits, GitHub releases, security scans, UI reviews, safe refactors, changelog updates, npm/PyPI release checks, CLI smoke tests, open-source launch, and docs reviews
- `agent-skill-kit init` — initialize config in any project
- `agent-skill-kit list` — list all built-in skills
- `agent-skill-kit show <skill>` — preview skill metadata and body
- `agent-skill-kit use <skill> --var key=value` — render a copy-paste-ready agent prompt
- `agent-skill-kit validate` — validate all skill files for quality and privacy

### Install

```
git clone https://github.com/stephenywilson/AgentSkillKit
cd AgentSkillKit
npm install && npm run build && npm link
agent-skill-kit --help
```

### Quick start

```
agent-skill-kit list
agent-skill-kit use github-release-polish --var project_path=/path/to/repo --var repo_url=https://github.com/user/repo --var version=0.1.0
```

Full changelog: https://github.com/stephenywilson/AgentSkillKit/blob/main/CHANGELOG.md
```

## Pre-release checklist

Run this before creating the GitHub release:

```bash
cd /path/to/AgentSkillKit
npm run build
npm run typecheck
node dist/cli.js --help
node dist/cli.js list
node dist/cli.js validate
npm run smoke
npm pack --dry-run
```

Then:

1. Commit and push all changes
2. Create the release on GitHub at: `https://github.com/stephenywilson/AgentSkillKit/releases/new`
3. Tag: `v0.1.0`
4. Title: `AgentSkillKit v0.1.0 — Initial Release`
5. Paste the release notes above
6. Publish
