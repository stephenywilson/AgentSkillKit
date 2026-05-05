---
name: AI Code Review
description: Structured code review with explicit scope boundaries. Reviews correctness, safety, style, and test coverage without rewriting code that does not need changing.
---

# AI Code Review

## When to use

Use to review a specific set of files before merging a branch, before a release, or after a significant change. Provide the files to review — do not run a blanket review of an entire large codebase.

## When not to use

- For refactoring — use `agent-safe-refactor` instead.
- For fixing a known bug — use `bug-fix-loop` instead.
- For security-specific secret scanning — use `security-secret-scan` instead.
- When you want a human reviewer's judgment call on product direction — AI code review covers correctness and safety, not product decisions.

## Required workflow

Read the files in `{{target_files}}` inside `{{project_path}}`. Do NOT modify any file during this skill unless you find a CRITICAL issue and it is a single-line fix (e.g., a clear null dereference with an obvious safe fix). Report everything else.

### Step 1 — Read and understand context

Before reviewing, read:
- The files listed in `{{target_files}}`
- Any directly imported modules (one level deep)
- Related tests if they exist

State what you understand each file/function is supposed to do before proceeding.

### Step 2 — Correctness review

For each function or module, check:
- Does it do what its name and documentation say?
- Are edge cases handled? (null/undefined, empty arrays, zero, negative numbers)
- Are errors thrown or returned appropriately?
- Are async operations handled with proper await/error handling?
- Are there off-by-one errors, wrong comparison operators, or logic inversions?

### Step 3 — Safety review

Check:
- Input validation: is external or user-provided input validated at boundaries?
- SQL/command injection: are queries parameterized? Are shell commands constructed safely?
- Path traversal: are file paths validated before use?
- Secrets: are there any hardcoded credentials?
- Permissions: does the code request more access than it needs?

### Step 4 — Style and maintainability

Check (against the project's existing style, not an external standard):
- Are function and variable names clear and consistent with the codebase?
- Are there functions longer than ~50 lines that could be meaningfully split?
- Are there copy-pasted blocks that should be extracted?
- Are comments explaining WHY (non-obvious decisions) or just narrating WHAT the code does?

Do NOT flag style issues if the existing codebase uses that style consistently.

### Step 5 — Test coverage assessment

Look at the test files for `{{target_files}}` (if they exist). Note:
- Are the core paths tested?
- Are the edge cases found in Step 2 tested?
- Are there obvious missing test cases?

Do NOT write tests in this skill — note missing coverage and leave it for the developer.

## Verification checklist

- [ ] All files in `{{target_files}}` were reviewed
- [ ] Correctness issues are clearly described with file and approximate line
- [ ] Safety issues are clearly described
- [ ] Style notes follow the project's existing conventions, not external impositions
- [ ] No files were modified without noting it
- [ ] Test coverage gaps are noted (not written)

## Final report format

```
CODE REVIEW — {{target_files}}
==============================

Files reviewed:
- <file>: <one-line summary of what it does>

CRITICAL ISSUES (correctness or safety bugs):
[CRITICAL] <file>:<approx line> — <description>

WARNINGS (likely problems):
[WARN] <file>:<approx line> — <description>

SUGGESTIONS (optional improvements):
[SUGGESTION] <file>:<approx line> — <description>

Test coverage gaps:
- <description>

Files modified during review:
- <list or NONE>

Overall assessment:
READY TO MERGE / NEEDS FIXES / BLOCKED (explain)
```

## 中文摘要

**AI 代码审查**

对指定文件进行结构化代码审查，覆盖正确性（边界值、错误处理）、安全性（输入验证、注入风险）、可维护性（命名、函数长度、重复代码）和测试覆盖率。不改写无需修改的代码，不强加外部风格规范。仅在 CRITICAL 问题有明显单行修复时才直接修改，其余均以报告形式呈现。
