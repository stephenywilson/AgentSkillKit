---
name: X Launch Post
description: Draft a concise, accurate X (Twitter) post for a project or feature launch. Focuses on clarity and honesty, not hype.
---

# X Launch Post

## When to use

Use when launching a new open-source project, releasing a significant new version, or announcing a new feature publicly on X (Twitter).

## When not to use

- For routine patch releases — not worth a launch post.
- If the project has no working public version yet — do not announce before people can actually use it.
- For other platforms (LinkedIn, Hacker News, Reddit) — each has different norms; this skill targets X's character limits and tone.

## Required workflow

Read `{{project_path}}/README.md` and `CHANGELOG.md` to understand what the project actually does and what is new in this release. Do NOT fabricate capabilities.

### Step 1 — Understand the project accurately

Read:
- `README.md` — what it does, target audience, install method
- `CHANGELOG.md` — what is new in `{{version}}`
- The one-line description from `package.json` or `pyproject.toml`

State in your plan:
- What the project does (one sentence, factual)
- What is new in this release (bullet list from CHANGELOG)
- Who it is for

### Step 2 — Draft the launch post

Write a draft X post. Rules:

**Length:**
- First post: 280 characters max (or use a thread if needed — mark as 1/ 2/ etc.)
- Thread posts: each under 280 characters

**Tone:**
- Direct and honest — state what it does, not what it aspires to be
- No hype phrases like "game-changing", "revolutionary", "10x", "make models think like X"
- Accurate claims only — if it does not do something, do not imply it does

**Required elements:**
- What the project is (one phrase)
- What is new or notable in this version
- Where to get it (GitHub URL: `{{repo_url}}`)
- 2–4 relevant hashtags

**Optional elements:**
- A one-line code example if it fits
- A screenshot description (describe what a screenshot would show, if applicable)

### Step 3 — Write an alternative shorter version

Write a second draft that is a single tweet, 240 characters or fewer. This is the fallback if the first draft is too long.

### Step 4 — Check factual accuracy

Review each claim in both drafts:
- Is the install method accurate?
- Does the version number match the current release?
- Are the features mentioned actually in this release (in CHANGELOG)?

Flag any inaccurate claims and correct them.

## Verification checklist

- [ ] Both drafts are accurate — no fabricated capabilities
- [ ] No hype phrases
- [ ] GitHub URL is `{{repo_url}}`
- [ ] Hashtags are relevant (not generic spam)
- [ ] Character count is within 280 per post
- [ ] Version number in post matches `{{version}}`

## Final report format

```
X LAUNCH POST DRAFTS
====================

Project: {{project_name}}
Version: {{version}}
URL: {{repo_url}}

--- Draft 1 (thread-ready) ---
1/
<post text — under 280 chars>

2/ (if needed)
<continuation>

--- Draft 2 (single post) ---
<post text — under 240 chars>

---

Factual checks:
- <claim> → VERIFIED / CORRECTED (explanation)

Notes:
- <any caveats about the drafts>
```

## 中文摘要

**X 发布帖子起草**

用于在 X (Twitter) 上发布开源项目或版本更新公告。先阅读 README 和 CHANGELOG 确保内容准确，禁止夸大宣传（"颠覆性"、"革命性"等词汇）。提供两版草稿：完整版（可多条推文）和精简版（单条，240字符以内）。每条声明需经过事实核查，确保与实际功能一致。
