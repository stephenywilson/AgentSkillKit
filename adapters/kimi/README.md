# AgentSkillKit — Kimi Code Adapter

## How Kimi Code uses skills

Kimi Code (Moonshot AI) works in a code workspace environment. Rendered AgentSkillKit skills provide structured task prompts that Kimi Code follows within its session.

## Workflow

1. **Render the skill**:

   ```bash
   agent-skill-kit use chrome-extension-qa \
     --var project_path=/path/to/extension \
     --var extension_name="My Extension" \
     > qa-prompt.txt
   ```

2. **Open Kimi Code** and start a new workspace or session.

3. **Paste the rendered skill** as the task input.

4. Kimi Code will read the scope, steps, and verification checklist from the skill body.

## Persistent project instructions

For ongoing projects, add key skill content to an `AGENTS.md` or `.kimi/instructions.md` file in your project root (depending on which Kimi Code reads in your version).

## What works well with Kimi Code

- Skills with clearly numbered workflow steps
- Explicit scope limits ("only work inside `{{project_path}}`")
- Structured final report formats — Kimi Code produces clean reports when given a template
- `security-secret-scan` and `github-readme-polish` are particularly effective

## Limitations

- Kimi Code's long-context window helps with large codebases, but very long skills may crowd out context for actual file content — use `agent-skill-kit show <skill>` first to preview the length.
- Shell command execution depends on the Kimi Code runtime environment's permissions.

## Example

Render and use the README polish skill:

```bash
agent-skill-kit use github-readme-polish \
  --var project_path=/path/to/project \
  --var repo_url=https://github.com/user/repo
```

Paste the output into Kimi Code and run.
