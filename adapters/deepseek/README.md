# AgentSkillKit — DeepSeek / Deep Code Adapter

## How DeepSeek uses skills

DeepSeek Coder and Deep Code accept task instructions as chat input or system context. Rendered AgentSkillKit skills provide clear, structured task definitions that DeepSeek follows well due to their explicit scope and step-by-step format.

## Workflow

1. **Render the skill**:

   ```bash
   agent-skill-kit use ai-code-review \
     --var project_path=/path/to/project \
     --var target_files="src/api.ts,src/auth.ts" \
     > review-prompt.txt
   ```

2. **Start a DeepSeek session** (DeepSeek Chat, Deep Code CLI, or API).

3. **Paste the rendered skill** as the initial message or system prompt.

4. DeepSeek will plan its approach, then execute the workflow step by step.

## API usage (example)

```python
import requests

with open("review-prompt.txt") as f:
    skill_prompt = f.read()

payload = {
    "model": "deepseek-coder",
    "messages": [{"role": "user", "content": skill_prompt}]
}
response = requests.post("https://api.deepseek.com/v1/chat/completions",
                         json=payload, headers={"Authorization": "Bearer $DEEPSEEK_API_KEY"})
```

## Notes on DeepSeek behavior

- DeepSeek Coder is strong at following structured step-by-step instructions — the Required Workflow sections in skills translate well.
- The explicit "do not modify files outside [path]" scope boundaries are important with DeepSeek because it can be proactive in proposing broader changes.
- The Final Report Format section helps enforce structured output instead of prose summaries.

## Limitations

- Deep Code's file access depends on the runtime; ensure it has access to `project_path`.
- Skills referencing shell commands need tool permissions in whatever runtime you use.

## Example

```bash
agent-skill-kit use security-secret-scan --var project_path=. > sec-scan.txt
# paste sec-scan.txt as the user message in your DeepSeek session
```
