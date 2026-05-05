# AgentSkillKit — Cursor Adapter

## How Cursor uses skills

Cursor is an AI-enhanced code editor with a built-in Composer/Agent mode and support for persistent rules files. AgentSkillKit skills integrate in two ways:

1. **One-shot via Composer** — paste a rendered skill directly into Cursor Composer
2. **Persistent via `.cursor/rules`** — place skill content in Cursor's rules directory for ongoing use

## Method 1 — Cursor Composer (one-shot)

1. **Render the skill**:

   ```bash
   agent-skill-kit use agent-safe-refactor \
     --var project_path=/path/to/project \
     --var target_files="src/utils.ts" \
     --var refactor_goal="extract pure functions" \
     > task.md
   ```

2. **Open Cursor Composer** (`Cmd+I` or `Ctrl+I`).

3. **Paste the rendered skill** into the Composer input.

4. Cursor will show a diff of proposed changes — review and accept selectively.

## Method 2 — Cursor Rules (persistent)

For skills you want available on every Composer session in a project:

1. Create `.cursor/rules/<skill-name>.mdc` in your project root.

2. Render the skill to that file:

   ```bash
   mkdir -p .cursor/rules
   agent-skill-kit use security-secret-scan \
     --var project_path=. \
     > .cursor/rules/security-scan.mdc
   ```

3. Cursor Composer will apply these rules automatically on relevant tasks.

## What works well with Cursor

- `agent-safe-refactor` — Cursor's diff viewer makes it easy to review bounded refactor changes
- `github-readme-polish` — clean README edits with line-level review
- `ai-code-review` — structured reviews that respect existing code style
- Skills with explicit scope limits prevent Cursor from touching unrelated files

## Limitations

- Cursor processes diffs interactively — skills that require running shell commands need the terminal panel.
- `.cursor/rules` files are included in every Composer context automatically; do not place sensitive variable values in rules files.
- The `.cursor/` directory is typically gitignored; rendered rules are local to your machine.

## Example

Refactor with a bounded scope:

```bash
agent-skill-kit use agent-safe-refactor \
  --var project_path=/path/to/project \
  --var target_files="src/auth/tokenValidator.ts" \
  --var refactor_goal="split into validateToken and decodeToken functions"
```

Copy the output into Cursor Composer and use Cmd+Enter to run.
