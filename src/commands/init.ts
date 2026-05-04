import * as path from 'path';
import chalk from 'chalk';
import { ensureDir, writeFileSafe } from '../utils/fs';
import { logger } from '../utils/logger';

interface InitOptions {
  force?: boolean;
}

const EXAMPLE_CUSTOM_SKILL = `---
id: example-custom-skill
title: Example Custom Skill
category: documentation
description: Example local custom skill — copy this file and edit it to create your own.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
safety_rules:
  - Only work inside {{project_path}}
  - Do not push or publish changes
  - Replace these safety rules with rules that match your task
checks:
  - Replace these checks with the actual checks for your task
output_expectations:
  - Replace these expectations with what your agent should produce
---

You are an example custom skill in AgentSkillKit.

This file lives at \`.agent-skill-kit/skills/example-custom-skill.md\` and is a starting point for writing your own local skills.

## How to use this template

1. Copy this file: \`cp .agent-skill-kit/skills/example-custom-skill.md .agent-skill-kit/skills/my-skill.md\`
2. Edit the frontmatter — change \`id\`, \`title\`, \`category\`, \`description\`
3. Replace this body with your own task instructions for an AI coding agent
4. Run \`agent-skill-kit validate\` to check the skill
5. Run \`agent-skill-kit use my-skill --var project_path={{project_path}}\` to render it

## What goes in the body

A good skill body has:

- A clear role for the agent
- Strict scope boundaries (which files it may touch)
- Step-by-step instructions
- A structured output format

## Example body structure

You are a <role>. Work only inside {{project_path}}.

### Scope
- Only modify files in <directory>
- Do not push, publish, or add features
- Report every change before applying

### Steps
1. Do task A
2. Do task B
3. Verify result

### Output
Print a structured report:

\`\`\`
TASK REPORT
===========
[✓] or [✗] Step 1
[✓] or [✗] Step 2

Files modified:
- <list>
\`\`\`

## Notes

- Local skills override built-in skills with the same id
- Run \`agent-skill-kit list\` to see all skills (built-in + local)
- See \`docs/custom-skills.md\` in the AgentSkillKit repo for the full guide
`;

export function runInit(options: InitOptions): void {
  const cwd = process.cwd();
  const configDir = path.join(cwd, '.agent-skill-kit');

  logger.info(`Initializing AgentSkillKit in: ${cwd}`);
  console.log('');

  ensureDir(path.join(configDir, 'skills'));
  ensureDir(path.join(configDir, 'workflows'));
  ensureDir(path.join(configDir, 'rules'));

  logger.success('Created .agent-skill-kit/skills/');
  logger.success('Created .agent-skill-kit/workflows/');
  logger.success('Created .agent-skill-kit/rules/');

  const config = {
    version: '0.1.1',
    created: new Date().toISOString().split('T')[0],
    custom_skills_dir: '.agent-skill-kit/skills',
    custom_workflows_dir: '.agent-skill-kit/workflows',
    custom_rules_dir: '.agent-skill-kit/rules',
  };

  const configPath = path.join(configDir, 'config.json');
  const wroteConfig = writeFileSafe(
    configPath,
    JSON.stringify(config, null, 2) + '\n',
    options.force ?? false
  );

  if (wroteConfig) {
    logger.success('Created .agent-skill-kit/config.json');
  } else {
    logger.warn('.agent-skill-kit/config.json already exists — pass --force to overwrite');
  }

  const examplePath = path.join(configDir, 'skills', 'example-custom-skill.md');
  const wroteExample = writeFileSafe(examplePath, EXAMPLE_CUSTOM_SKILL, options.force ?? false);

  if (wroteExample) {
    logger.success('Created .agent-skill-kit/skills/example-custom-skill.md');
  } else {
    logger.warn(
      '.agent-skill-kit/skills/example-custom-skill.md already exists — pass --force to overwrite'
    );
  }

  console.log('');
  console.log(chalk.bold('AgentSkillKit initialized.'));
  console.log('');
  console.log('Next steps:');
  console.log(`  ${chalk.cyan('agent-skill-kit list')}                          List built-in + local skills`);
  console.log(`  ${chalk.cyan('agent-skill-kit show example-custom-skill')}     Preview your local example`);
  console.log(`  ${chalk.cyan('agent-skill-kit use example-custom-skill --var project_path=.')}`);
  console.log('');
}
