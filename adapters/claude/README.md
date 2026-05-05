# AgentSkillKit — Claude Code Adapter

## How Claude Code uses skills

Claude Code is a terminal-based AI coding agent. Skills are rendered as plain text and pasted directly into a Claude Code session, or passed as initial context.

## Workflow

1. **Render the skill** from your project directory:

   ```bash
   agent-skill-kit use github-release-polish \
     --var project_path=/path/to/repo \
     --var repo_url=https://github.com/user/repo \
     --var version=1.0.0 \
     > prompt.txt
   ```

2. **Start a Claude Code session** in your project directory:

   ```bash
   cd /path/to/repo
   claude
   ```

3. **Paste the rendered skill** into the Claude Code input, or pipe it as stdin.

4. **Review Claude's plan** before it makes changes — Claude Code will list what it intends to do.

5. **Accept or reject** each file change through Claude Code's diff interface.

## Recommended skill placement

For persistent per-project instructions, place the rendered skill body into a `CLAUDE.md` file at the project root. Claude Code reads this automatically at session start.

```bash
agent-skill-kit use agent-safe-refactor \
  --var project_path=. \
  --var target_files="src/auth.ts" \
  --var refactor_goal="extract token validation" \
  >> CLAUDE.md
```

## Limitations

- Claude Code processes one session at a time; long skills may need to be split if the context gets crowded.
- Skills that require running shell commands depend on Claude Code's permission settings (`allowedTools`).
- Variables not provided via `--var` remain as `{{placeholder}}` — review the rendered output before pasting.

## Example

```bash
agent-skill-kit use security-secret-scan \
  --var project_path=/path/to/project \
  | pbcopy   # copies rendered prompt to clipboard on macOS
```

Then paste into Claude Code and run.
