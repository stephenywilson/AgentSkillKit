# AgentSkillKit vs RepoBlackbox

AgentSkillKit and RepoBlackbox are complementary tools that address different phases of AI-assisted development.

## What each tool does

### AgentSkillKit

AgentSkillKit helps you write better task instructions *before* the AI coding agent starts working.

It provides a library of structured, reusable task packs — called skills — that you can render into precise, copy-paste-ready prompts for Claude Code, Codex, Cursor, or any other AI coding agent.

Use AgentSkillKit to answer: **"What exactly should I tell the agent to do?"**

### RepoBlackbox

RepoBlackbox takes snapshots of your repository at key points — before and after AI coding work — and produces structured reports of what changed.

It gives you a safety layer: audit trails, scope enforcement, and clear change reports that let you review and understand AI-generated changes before merging or shipping.

Use RepoBlackbox to answer: **"What did the agent actually change, and is it safe?"**

## How they work together

A typical AI-assisted development workflow:

```
1. You have a task.
2. AgentSkillKit → renders a precise, scoped prompt.
3. You copy the prompt into your AI coding agent.
4. RepoBlackbox → snapshots the repo before the agent runs.
5. The agent executes the task.
6. RepoBlackbox → snapshots the repo after.
7. RepoBlackbox → generates a diff report of what changed.
8. You review, approve, and merge.
```

Neither tool is required for the other to work. But together they address the two biggest risks in AI-assisted development:

- **Unclear instructions** → agent does the wrong thing → AgentSkillKit reduces this risk
- **Unreviewed changes** → agent breaks something quietly → RepoBlackbox reduces this risk

## A simple analogy

Think of building a house:
- AgentSkillKit is the architect's blueprint — it defines precisely what to build.
- RepoBlackbox is the building inspector's report — it verifies what was actually built.

You would not want a contractor to start without a blueprint. And you would not want to move in without an inspection.

## In practice

When you run:

```
agent-skill-kit use agent-safe-refactor \
  --var project_path=/path/to/project \
  --var target_files=src/auth.ts \
  --var refactor_goal="Extract token validation into a pure function"
```

You get a prompt that tells the agent exactly what to change and what NOT to change.

When you then run RepoBlackbox before and after, you get a report confirming the agent only touched `src/auth.ts` and the test file — and not 12 other files it "helpfully" decided to update.

## Summary

| Tool | When to use | Core output |
|------|-------------|-------------|
| AgentSkillKit | Before the agent runs | Precise, scoped task prompt |
| RepoBlackbox | Before and after the agent runs | Change audit report |

Together: safer, more predictable, and more auditable AI-assisted development.
