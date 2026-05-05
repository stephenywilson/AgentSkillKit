#!/usr/bin/env node

import { Command } from 'commander';
import { runInit } from './commands/init';
import { runList } from './commands/list';
import { runShow } from './commands/show';
import { runUse } from './commands/use';
import { runValidate } from './commands/validate';

const program = new Command();

program
  .name('agent-skill-kit')
  .description('Universal workflow skills for Claude Code, Codex, Qwen Code, DeepSeek, Kimi, Cursor, and AI coding agents.')
  .version('0.2.0', '-v, --version', 'output the current version');

program
  .command('init')
  .description(
    'Initialize AgentSkillKit config and create .agent-skill-kit/skills/example-custom-skill.md'
  )
  .option('--force', 'overwrite existing config and example files')
  .action((options: { force?: boolean }) => {
    runInit({ force: options.force });
  });

program
  .command('list')
  .description('List all built-in skills with id, category, title, and description')
  .action(() => {
    runList();
  });

program
  .command('show <skill>')
  .description('Show metadata, checks, and body preview for a skill')
  .action((skill: string) => {
    runShow(skill);
  });

program
  .command('use <skill>')
  .description('Render a skill as a copy-paste-ready agent prompt')
  .option(
    '--var <assignment>',
    'set a variable as key=value (repeatable)',
    (val: string, prev: string[]) => prev.concat([val]),
    [] as string[]
  )
  .action((skill: string, options: { var: string[] }) => {
    runUse(skill, { var: options.var });
  });

program
  .command('validate')
  .description('Validate all built-in skill files for correctness and privacy')
  .action(() => {
    runValidate();
  });

program.parse(process.argv);
