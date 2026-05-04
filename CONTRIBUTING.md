# Contributing to AgentSkillKit

Thank you for considering a contribution. AgentSkillKit is a small, focused project — its value is in the quality of its skills and the reliability of its CLI. Contributions of new skills, bug fixes, and documentation improvements are all welcome.

## Install from source

```bash
git clone https://github.com/stephenywilson/AgentSkillKit
cd AgentSkillKit
npm install
npm run build
npm link
agent-skill-kit --help
```

## Development workflow

Run these commands during development:

```bash
npm run build       # compile TypeScript to dist/
npm run typecheck   # type-check without emitting (faster)
npm run smoke       # run the full smoke test suite
```

Before opening a PR, all three must succeed.

## Adding a new built-in skill

1. Create `skills/<my-skill-id>.md` (use kebab-case for the filename and id)
2. Use the existing skills as a template — see `docs/skill-format.md` for the full frontmatter spec
3. Required frontmatter fields:
   - `id` — must match the filename without `.md`
   - `title` — human-readable name
   - `category` — one of: `release`, `documentation`, `security`, `refactoring`, `testing`, `maintenance`, `design`
   - `description` — single-line summary
   - `targets` — comma-separated list (e.g., `Claude Code, Codex, Cursor`)
   - `variables` — list of variable names used in the body
4. Body should follow the structure described in `docs/writing-skills.md`:
   - Set the agent's role
   - Define strict scope (what the agent may and may not touch)
   - Provide step-by-step instructions
   - Specify the expected output format
5. Run `node dist/cli.js validate` to confirm the new skill passes all checks

## Testing variable rendering

After writing a skill, render it with sample variables to confirm placeholders work:

```bash
node dist/cli.js use my-skill-id \
  --var project_path=/tmp/example \
  --var version=1.0.0
```

Verify that no `{{...}}` placeholders remain in the rendered output for any variable you provided.

## Smoke test

```bash
npm run smoke
```

The smoke test covers:
- TypeScript build
- `--help` and `--version`
- `list`, `show`, `use`, `validate`
- Variable substitution
- Missing-variable warnings
- Error handling for unknown skills
- Local custom skill flow (init in a temp project, then list/show/use/validate)
- Privacy scan on source files

If your change touches the CLI, add a corresponding smoke test case in `scripts/smoke-test.sh`.

## Code style

- TypeScript with `strict: true`
- No new runtime dependencies without discussion (the package is intentionally minimal)
- Two-space indentation
- Prefer explicit types over `any`
- Keep functions small and single-purpose

## Privacy and safety rules

These apply to every contribution:

- **No private paths** in committed files. Use `/path/to/project` or `/tmp/example` in examples
- **No API keys or secrets**, even in example files
- **No external API calls** at runtime — AgentSkillKit is local-first by design
- **No skill that auto-publishes** to a registry — skills must always print the publish command rather than running it

## Pull request guidelines

1. Open an issue first for non-trivial changes
2. One logical change per PR
3. Update `CHANGELOG.md` under `[Unreleased]`
4. Include a smoke test case if the change touches the CLI
5. Describe the change in the PR body: what, why, and how to test

## Reporting bugs

Open an issue at `https://github.com/stephenywilson/AgentSkillKit/issues` with:
- AgentSkillKit version (`agent-skill-kit --version`)
- Node version (`node --version`)
- Operating system
- Steps to reproduce
- Expected vs. actual behavior

## License

By contributing, you agree that your contributions will be licensed under the Apache License 2.0.
