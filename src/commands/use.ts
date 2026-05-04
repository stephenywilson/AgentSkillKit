import chalk from 'chalk';
import { loadSkill } from '../core/loadSkill';
import { renderSkill, findMissingVars } from '../core/renderSkill';
import { parseVars } from '../core/variables';
import { logger } from '../utils/logger';

interface UseOptions {
  var?: string[];
}

export function runUse(id: string, options: UseOptions): void {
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

  const { frontmatter, body, source } = skill;

  let vars: Record<string, string> = {};
  if (options.var && options.var.length > 0) {
    try {
      vars = parseVars(options.var);
    } catch (e: any) {
      logger.error(e.message);
      process.exit(1);
    }
  }

  const missing = findMissingVars(body, frontmatter.variables ?? [], vars);
  if (missing.length > 0) {
    logger.warn(`Missing variables (placeholders left in output):`);
    for (const v of missing) {
      logger.warn(`  --var ${v}=<value>`);
    }
  }

  const rendered = renderSkill(body, vars);

  process.stderr.write(chalk.dim('─'.repeat(62)) + '\n');
  process.stderr.write(chalk.bold.cyan(` AgentSkillKit — ${frontmatter.title}`) + '\n');
  process.stderr.write(
    chalk.dim(
      ` Category: ${frontmatter.category}  |  Source: ${source}  |  Targets: ${frontmatter.targets}`
    ) + '\n'
  );
  if (Object.keys(vars).length > 0) {
    const varStr = Object.entries(vars)
      .map(([k, v]) => `${k}=${v}`)
      .join('  ');
    process.stderr.write(chalk.dim(` Variables: ${varStr}`) + '\n');
  }
  process.stderr.write(chalk.dim('─'.repeat(62)) + '\n');
  process.stderr.write('\n');

  process.stdout.write(rendered + '\n');

  process.stderr.write('\n');
  process.stderr.write(chalk.dim('─'.repeat(62)) + '\n');
  process.stderr.write(chalk.dim(' Tip: pipe to a file with > prompt.txt for easy pasting') + '\n');
  process.stderr.write(chalk.dim('─'.repeat(62)) + '\n');
}
