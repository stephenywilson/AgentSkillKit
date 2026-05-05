# AgentSkillKit — Qwen Code Adapter

## How Qwen Code uses skills

Qwen Code (Alibaba's coding agent) follows structured task instructions. Rendered skills work as the initial task prompt or as a persistent instruction block in the project's `AGENTS.md`.

## Workflow

1. **Render the skill**:

   ```bash
   agent-skill-kit use agent-safe-refactor \
     --var project_path=/path/to/project \
     --var target_files="src/index.ts" \
     --var refactor_goal="extract utility functions" \
     > task.md
   ```

2. **Open Qwen Code** in your project directory.

3. **Paste the rendered skill** as the task input.

4. Qwen Code will read the role, scope, and step instructions from the skill body.

## Persistent project instructions

Place key skill content in `AGENTS.md` at your project root:

```bash
cat > AGENTS.md << 'EOF'
# Project Instructions

## Safety rules
- Only work inside /path/to/project
- Do not push or publish

## Current task
$(agent-skill-kit use github-readme-polish --var project_path=. 2>/dev/null)
EOF
```

## Limitations

- Qwen Code's tool access and permissions depend on the runtime environment. Skills that run shell commands need corresponding permissions configured.
- Very long skills may need to be split or summarized for Qwen Code's effective context window.

## Example

```bash
agent-skill-kit use bug-fix-loop \
  --var project_path=/path/to/project \
  --var issue_description="TypeError in src/utils.ts line 42"
```

Paste the output into Qwen Code as the task description.
