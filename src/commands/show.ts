import chalk from 'chalk';
import { loadSkill } from '../core/loadSkill';
import { logger } from '../utils/logger';

export function runShow(id: string): void {
  let skill;
  try {
    skill = loadSkill(id, {
      onOverride: (overriddenId) => {
        logger.warn(`local skill overrides built-in skill: ${overriddenId}`);
      },
    });
  } catch (e: any) {
    logger.error(e.message);
    process.exit(1);
  }

  const { frontmatter, body, source, format, filePath } = skill;
  const sourceLabel = source === 'local' ? chalk.green('local') : chalk.dim('builtin');
  const formatLabel = format === 'skill-md' ? chalk.magenta('skill.md') : chalk.dim('legacy');

  console.log('');
  console.log(chalk.bold.white('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
  console.log(chalk.bold.cyan(`  ${frontmatter.title}`));
  console.log(chalk.bold.white('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'));
  console.log('');
  console.log(`  ${chalk.bold('ID:')}           ${frontmatter.id}`);
  console.log(`  ${chalk.bold('Source:')}       ${sourceLabel}  ${formatLabel}  ${chalk.dim(filePath)}`);
  console.log(`  ${chalk.bold('Category:')}     ${chalk.yellow(frontmatter.category)}`);
  console.log(`  ${chalk.bold('Targets:')}      ${frontmatter.targets}`);
  console.log(`  ${chalk.bold('Description:')}  ${frontmatter.description}`);

  if (frontmatter.variables?.length > 0) {
    console.log(
      `  ${chalk.bold('Variables:')}    ` +
      frontmatter.variables.map((v) => chalk.green(`{{${v}}}`)).join('  ')
    );
  }

  if (frontmatter.safety_rules?.length > 0) {
    console.log('');
    console.log(`  ${chalk.bold('Safety rules:')}`);
    for (const rule of frontmatter.safety_rules) {
      console.log(`    ${chalk.dim('•')} ${rule}`);
    }
  }

  if (frontmatter.checks?.length > 0) {
    console.log('');
    console.log(`  ${chalk.bold('Checks:')}`);
    for (const check of frontmatter.checks) {
      console.log(`    ${chalk.dim('□')} ${check}`);
    }
  }

  if (frontmatter.output_expectations?.length > 0) {
    console.log('');
    console.log(`  ${chalk.bold('Output expectations:')}`);
    for (const exp of frontmatter.output_expectations) {
      console.log(`    ${chalk.dim('→')} ${exp}`);
    }
  }

  console.log('');
  console.log(`  ${chalk.bold('Body preview:')}`);
  console.log(chalk.dim('  ' + '─'.repeat(56)));

  const previewLines = body.split('\n').slice(0, 12);
  for (const line of previewLines) {
    console.log(`  ${chalk.dim(line)}`);
  }

  if (body.split('\n').length > 12) {
    console.log(`  ${chalk.dim(`... use "agent-skill-kit use ${id}" to render the full prompt`)}`);
  }

  console.log('');
}
