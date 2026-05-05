# AgentSkillKit — Codex Adapter

## How Codex uses skills

Codex (OpenAI's code-generation model) accepts task instructions as part of a system prompt, a task description, or a conversation turn. Rendered AgentSkillKit skills work as either the system context or the initial user message.

## Workflow

1. **Render the skill**:

   ```bash
   agent-skill-kit use npm-package-release-check \
     --var project_path=/path/to/project \
     --var package_name=my-package \
     --var version=1.0.0 \
     > prompt.txt
   ```

2. **Pass the rendered content as the task context** when calling the Codex API or CLI:

   - As a system prompt if you want the skill behavior active throughout the session.
   - As the first user message if you want a one-shot task run.

3. **Review the plan** Codex outputs before confirming file edits.

## API usage (example)

```python
import openai

with open("prompt.txt") as f:
    skill_prompt = f.read()

response = openai.chat.completions.create(
    model="codex-model",
    messages=[
        {"role": "system", "content": skill_prompt},
        {"role": "user", "content": "Run the release check now."}
    ]
)
```

## Limitations

- Codex operates on the codebase via tool calls or file access configured by the runtime — ensure the agent has access to the `project_path` specified in the skill.
- Skills that reference shell commands (`npm test`, `npm pack --dry-run`) need corresponding tool permissions.

## Example

Render the security scan and use it as a one-shot task:

```bash
agent-skill-kit use security-secret-scan --var project_path=. > scan-prompt.txt
# paste scan-prompt.txt as the user message in the Codex task interface
```
