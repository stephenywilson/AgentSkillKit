---
name: Bug Fix Loop
description: Structured bug-fix cycle for AI coding agents. Reproduce the issue, isolate the root cause, apply a minimal fix, verify the fix, and confirm no regressions.
---

# Bug Fix Loop

## When to use

Use this skill when you have a specific, reproducible bug to fix. It enforces a methodical approach: understand before touching, fix minimally, verify rigorously.

## When not to use

- For vague "the code feels wrong" concerns — define the bug first, then use this skill.
- For large refactors — use `agent-safe-refactor` instead.
- For performance optimization — this skill is for correctness bugs, not performance.
- When you do not have a way to reproduce the bug — do not attempt a fix without reproduction.

## Required workflow

Work only inside `{{project_path}}`. Do not modify files outside the stated scope. Do not add new features while fixing the bug.

### Step 1 — Understand the bug

Read `{{issue_description}}` carefully.

State in your plan:
1. What is the expected behavior?
2. What is the actual behavior?
3. Which files are most likely involved?

Do NOT start editing files at this step.

### Step 2 — Reproduce the bug

Run the reproduction steps from `{{reproduction_steps}}` (or derive them from the issue description).

Confirm the bug is reproducible with the current codebase. If it cannot be reproduced:
- Report that the bug could not be reproduced
- State what you tried
- Stop — do not proceed with a fix for an unreproducible bug

### Step 3 — Identify the root cause

Read the relevant source files. Do NOT edit yet.

State the root cause clearly:
- Which function, line, or component is responsible?
- Why does it produce the wrong behavior?
- Is this a logic error, a type error, a missing null check, a race condition, or something else?

If uncertain, state your hypothesis and what additional information would confirm it.

### Step 4 — Apply a minimal fix

Apply the smallest change that fixes the root cause. Rules:
- Only modify files directly involved in the bug
- Do not refactor surrounding code while fixing
- Do not add features, flags, or new error handling for unrelated cases
- Do not change test files (you may only run them)
- If the fix requires changing a shared utility, note the potential ripple effects

### Step 5 — Verify the fix

Reproduce the original bug steps again. Confirm the bug no longer occurs.

If tests exist, run them: `npm test`, `python -m pytest`, `cargo test`, or `go test ./...` — whichever applies.

Report PASS or FAIL.

### Step 6 — Regression check

Run the full test suite if available. Confirm no previously passing tests now fail.

If any test fails after your fix, it is likely a regression. Revert or adjust the fix and report.

## Verification checklist

- [ ] Bug is reproducible before the fix
- [ ] Root cause is clearly stated
- [ ] Fix is minimal — no unrelated changes
- [ ] Bug no longer reproduces after the fix
- [ ] Tests pass (or no tests exist — noted)
- [ ] No new test failures introduced
- [ ] No features added, no behavior changed beyond the fix

## Final report format

```
BUG FIX REPORT
==============

Issue: {{issue_description}}

Root cause:
<one or two sentences explaining why the bug occurred>

Fix applied:
- <file>:<line range> — <description of change>

Reproduction (before fix): CONFIRMED / COULD NOT REPRODUCE
Reproduction (after fix): BUG GONE / STILL PRESENT

Test results:
- <test command>: PASS / FAIL
- Regressions: NONE / <list any failing tests>

Files modified:
- <list>

Remaining risks:
<anything the developer should know or verify>
```

## 中文摘要

**Bug 修复循环**

用于修复具体、可复现的 Bug。流程：复现问题 → 读取源码、定位根因 → 最小化修复 → 验证修复效果 → 运行测试、确认无回归。禁止在修复过程中重构无关代码或新增功能。若 Bug 无法复现，必须停下来报告，不得盲目修改。
