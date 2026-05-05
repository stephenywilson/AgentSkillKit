# Changelog

All notable changes to AgentSkillKit are documented here.

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] — 2026-05-05

### Added

- Universal agent positioning: Claude Code, Codex, Qwen Code, DeepSeek, Kimi Code, Cursor, and AGENTS.md-compatible agents
- `adapters/` directory with per-agent README guides (claude, codex, qwen, deepseek, kimi, cursor, generic-agents-md)
- SKILL.md directory format for 8 new built-in skills: `repo-public-release-audit`, `bug-fix-loop`, `npm-package-release-check`, `github-readme-polish`, `security-secret-scan`, `ai-code-review`, `chrome-extension-qa`, `x-launch-post`
- Root `AGENTS.md` — project-level instruction file for contributors and AI agents
- `examples/` directory: 4 AGENTS.md templates for JavaScript/npm, Python CLI, Chrome extension, and open-source launch projects
- Validation now covers SKILL.md format: checks frontmatter (`name`, `description`), private paths, secrets, and prohibited chain-of-thought instructions

### Changed

- README: subtitle updated to universal agent scope; added "Why skills instead of prompts?", "Supported agents", and refined positioning
- Package description updated to universal agent framing
- CLI version bumped to 0.2.0

### Unchanged

- All v0.1.1 legacy skills (flat .md files) remain fully functional
- CLI commands (`init`, `list`, `show`, `use`, `validate`) unchanged

## [0.1.1] — 2026-05-04

### Added

- Local custom skill support: skills in `.agent-skill-kit/skills/*.md` are loaded alongside built-in skills
- `agent-skill-kit list` now shows a SOURCE column (`builtin` / `local`) and a per-source count
- `agent-skill-kit show` now displays the skill source and absolute file path
- `agent-skill-kit use` metadata header now includes the source
- `agent-skill-kit validate` now validates both built-in and local skills (gracefully skips local if directory does not exist)
- `agent-skill-kit init` now always creates `.agent-skill-kit/skills/example-custom-skill.md` (still no overwrite without `--force`)
- Local skills with the same `id` as a built-in skill override the built-in, with a warning printed
- New doc: `docs/custom-skills.md`
- New: `CONTRIBUTING.md` and `SECURITY.md`
- Smoke test now exercises the full local-custom-skill flow (init → list → show → use → validate) in a temp project

### Changed

- `init` no longer takes `--with-examples`; the example custom skill is always created (use `--force` to overwrite)
- README updated with a `## Local Custom Skills` section and a clear "install from source" note

## [0.1.0] — 2026-05-04

### Added

- 12 built-in skills: `readme-audit`, `github-release-polish`, `security-privacy-scan`, `ui-screenshot-audit`, `agent-safe-refactor`, `repo-url-fix`, `changelog-update`, `npm-package-release-check`, `python-package-release-check`, `cli-smoke-test`, `open-source-launch`, `docs-structure-review`
- `agent-skill-kit init` — initialize `.agent-skill-kit/` config directory in any project
- `agent-skill-kit list` — list all built-in skills with id, category, title, and description
- `agent-skill-kit show <skill>` — show skill metadata, safety rules, checks, and body preview
- `agent-skill-kit use <skill> --var key=value` — render a skill as a copy-paste-ready agent prompt with variable substitution
- `agent-skill-kit validate` — validate all built-in skills for required fields, body quality, variable consistency, and privacy
- Variable substitution with `{{variable_name}}` placeholders
- Metadata output to stderr and rendered body to stdout (pipe-friendly)
- Skill format: Markdown with YAML frontmatter (id, title, category, description, targets, variables, safety_rules, checks, output_expectations)
- Apache-2.0 license

[Unreleased]: https://github.com/stephenywilson/AgentSkillKit/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/stephenywilson/AgentSkillKit/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/stephenywilson/AgentSkillKit/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/stephenywilson/AgentSkillKit/releases/tag/v0.1.0
