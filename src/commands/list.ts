import chalk from 'chalk';
import { listAllSkills } from '../core/loadSkill';
import { logger } from '../utils/logger';

export function runList(): void {
  let skills;
  try {
    skills = listAllSkills({
      onOverride: (id) => {
        logger.warn(`local skill overrides built-in skill: ${id}`);
      },
    });
  } catch (e: any) {
    logger.error(e.message);
    process.exit(1);
  }

  const idW = Math.max(4, ...skills.map((s) => s.frontmatter.id.length));
  const catW = Math.max(8, ...skills.map((s) => s.frontmatter.category.length));
  const titleW = Math.max(5, ...skills.map((s) => s.frontmatter.title.length));
  const sourceW = 7;

  const pad = (s: string, w: number) => s.padEnd(w);

  console.log('');
  console.log(
    chalk.bold(pad('ID', idW)) + '  ' +
    chalk.bold(pad('SOURCE', sourceW)) + '  ' +
    chalk.bold(pad('CATEGORY', catW)) + '  ' +
    chalk.bold(pad('TITLE', titleW)) + '  ' +
    chalk.bold('DESCRIPTION')
  );
  console.log(chalk.dim('─'.repeat(idW + sourceW + catW + titleW + 46)));

  for (const skill of skills) {
    const { id, category, title, description } = skill.frontmatter;
    const desc = description.length > 56 ? description.slice(0, 56) + '…' : description;
    const sourceColored = skill.source === 'local'
      ? chalk.green(pad('local', sourceW))
      : chalk.dim(pad('builtin', sourceW));
    console.log(
      chalk.cyan(pad(id, idW)) + '  ' +
      sourceColored + '  ' +
      chalk.yellow(pad(category, catW)) + '  ' +
      pad(title, titleW) + '  ' +
      chalk.dim(desc)
    );
  }

  const builtinCount = skills.filter((s) => s.source === 'builtin').length;
  const localCount = skills.filter((s) => s.source === 'local').length;

  console.log('');
  const summary = localCount > 0
    ? `${skills.length} skills (${builtinCount} built-in, ${localCount} local)`
    : `${skills.length} built-in skills`;
  console.log(
    chalk.dim(`${summary}  ·  agent-skill-kit show <id>  ·  agent-skill-kit use <id>`)
  );
  console.log('');
}
