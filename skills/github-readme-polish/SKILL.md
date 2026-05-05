---
name: GitHub README Polish
description: Polish a README.md for public GitHub quality. Fixes broken URLs, install commands, placeholder text, and improves clarity and scannability.
---

# GitHub README Polish

## When to use

Use when a README exists but needs quality improvement before a public release, product launch, or after significant functionality changes.

## When not to use

- For creating a README from scratch — write one manually first, then use this skill to improve it.
- For purely technical documentation (API docs, architecture notes) — use `docs-structure-review` instead.
- For fixing a wrong clone URL specifically — use `repo-url-fix` instead (faster and more targeted).

## Required workflow

Work only inside `{{project_path}}`. Only modify `README.md` (and referenced files like `CONTRIBUTING.md` if correction is clearly needed). Do not push changes.

### Step 1 — Read the current README

Read `README.md` fully. Also read:
- `package.json` or `pyproject.toml` — to get the actual package name and version
- `LICENSE` — to confirm the license type
- `CHANGELOG.md` — for recent changes that README may not reflect

Note the actual package name and CLI command (if any).

### Step 2 — Fix CRITICAL issues

Apply these fixes directly:

**Broken install commands:**
Find commands like `npm install <name>` or `pip install <name>`. Verify the package name matches the actual manifest. Fix mismatches.

**Wrong clone URL:**
Find `git clone <url>` commands. Verify the URL is `{{repo_url}}`. Fix if wrong.

**Placeholder text:**
Search for: `YOUR_REPO`, `your-username`, `TODO`, `[placeholder]`, `<your-name>`, `example.com`. Replace with correct values or remove.

**License mismatch:**
The README license claim must match the `LICENSE` file. Fix if inconsistent.

### Step 3 — Check required sections

Each of these should exist (note if missing, do not add without context):

- Title (`# Project Name`)
- One-line description
- Install instructions
- Quick start or usage example
- License mention

If a required section is missing, add a minimal version if you can do so accurately. If unsure what to put, flag it as a WARN rather than guessing.

### Step 4 — Improve scannability

Check:
- Are headers in a logical order?
- Are code blocks properly fenced with the correct language (` ```bash `, ` ```typescript `)?
- Are there walls of text that should be bulleted lists?
- Are important commands highlighted in inline code (` `backticks` `)?

Apply clear formatting improvements. Do not rewrite paragraphs that are substantively correct.

### Step 5 — Final read-through

Read the README as a first-time visitor would. Ask:
- Do I know what this project does in the first 5 seconds?
- Can I install and run it from the README alone?
- Are there obvious gaps or confusing sections?

Note any remaining issues as SUGGESTIONS.

## Verification checklist

- [ ] Install command matches actual package name
- [ ] Clone URL matches `{{repo_url}}`
- [ ] No placeholder text (`YOUR_REPO`, `TODO`, etc.)
- [ ] License mention matches `LICENSE` file
- [ ] Title and one-line description present
- [ ] Code blocks use correct language identifiers
- [ ] No broken Markdown formatting (unclosed backticks, broken links)

## Final report format

```
README POLISH REPORT
====================

Fixes applied:
- <file>:<approximate line> — <description of change>

WARN (needs attention, not auto-fixed):
- <issue>

SUGGESTIONS (optional improvements):
- <issue>

Files modified:
- README.md (and any others)

README quality: GOOD / NEEDS WORK / BLOCKED (explain if blocked)
```

## 中文摘要

**GitHub README 优化**

用于在公开发布或重大功能更新前提升 README 质量。自动修复：错误的安装命令、错误的 clone URL、占位符文本（如 `YOUR_REPO`）、License 不一致。检查必要章节（标题、描述、安装说明）和格式规范（代码块标记、Markdown 结构）。不猜测内容——无法确定时标记为 WARN 而非直接填充。
