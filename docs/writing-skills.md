# Writing Good Skills

A skill is only as useful as the instructions it contains. This guide explains the principles behind writing skills that produce reliable, safe, and high-quality output from AI coding agents.

## The core principle: specificity over vagueness

An AI agent will execute your instructions literally. Vague instructions produce inconsistent results. Every skill should be specific enough that two different agents reading it would produce the same outcome.

**Bad:**
> Improve the README.

**Good:**
> Check that the clone URL in README.md matches {{repo_url}}. If it does not, replace it. Check that the install command in the Quick Start section uses the package name from package.json. If it does not, fix it. Report every change you make.

## Structure every skill the same way

A good skill has five parts:

### 1. Role

Set the agent's perspective in the first two sentences.

```
You are a release engineer preparing {{project_path}} for a public GitHub release.
Act as if this code will be reviewed by 10,000 developers tomorrow.
```

Role-setting improves output quality and reduces hallucination. An agent that "is" a release engineer will apply release-engineer judgment; an agent with no context will guess.

### 2. Scope

Define exactly where the agent may work and what it may not do. Be explicit.

```
## Scope

- Only modify files inside: {{project_path}}
- Do not modify files in any other directory
- Do not push or publish changes
- Do not add new features
- Do not change behavior — only fix references and documentation
```

Scope is your safety boundary. Without it, agents sometimes "helpfully" modify files you did not expect them to touch.

### 3. Ordered steps

Write the task as ordered steps with clear sub-items. Do not write a wall of text.

```
## Step 1 — Check version consistency

Read package.json. Find the "version" field.
Compare it to {{version}}.
If they differ, update package.json to match {{version}}.

## Step 2 — Run tests

Run: npm test
Report PASS or FAIL.
If FAIL, stop and show the error — do not continue to the next step.
```

Order matters. Some steps depend on previous ones. Explicit ordering prevents agents from running ahead and making changes before required checks.

### 4. Safety rules

Include explicit rules for things the agent must not do.

```
## Safety rules

- Do not run npm publish
- Do not create a git tag (print the command, do not run it)
- Do not delete files without listing them and asking first
- If you find a secret or API key, stop and report it immediately
```

Safety rules are the safety net for irreversible actions. Include them for every skill that touches release, publishing, or destructive operations.

### 5. Output format

Specify exactly what the agent should print at the end. This makes the output machine-readable and human-scannable.

```
## Final report

Print in this exact format:
```
REPORT TITLE
============

[✓] or [✗] Check one: <status>
[✓] or [✗] Check two: <status>

Files modified:
- <filename>: <one-line summary>

Remaining issues: <count>
```

A structured output format lets you quickly scan results and avoids getting a wall of prose.

## Variable naming conventions

Use lowercase snake_case for variable names:
- `project_path` — path to the project directory
- `repo_url` — full GitHub URL (without trailing slash)
- `package_name` — npm or PyPI package name
- `version` — semver version string
- `release_date` — ISO date string (YYYY-MM-DD)

Always declare every variable in the frontmatter `variables` list. This helps users know what to pass with `--var` before reading the full body.

## What not to write

**Do not write vague checks.** "Make sure the code is good" is not a check.

**Do not write open-ended tasks.** "Improve the codebase" will produce unpredictable and potentially destructive changes.

**Do not write skills that require external APIs.** AgentSkillKit is local-first. Skills should work offline.

**Do not write skills that publish automatically.** Always print the publish command and let the developer run it manually.

**Do not write multi-step tasks as a single paragraph.** Break every task into numbered steps.

## Example: before and after

### Before (too vague)

```
Clean up the README and make sure it is ready for GitHub.
```

### After (specific and safe)

```
You are a technical writer reviewing {{project_path}}/README.md for public GitHub release.

## Scope
- Only modify README.md
- Do not modify code, tests, or other docs
- Do not push

## Steps

### 1. Check clone URL
The clone URL must be exactly: {{repo_url}}
Find every occurrence of a git clone command and verify it.

### 2. Check install command  
Find the install command. Verify it uses the package name from package.json.

### 3. Check license reference
Confirm the license type from LICENSE is mentioned in README.

## Output
Print each check as PASS or FAIL with a one-line explanation.
List every change applied.
```

The second version can be run 100 times by 100 different agents and produce consistent results.
