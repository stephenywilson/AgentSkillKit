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
  const fmtW = 8;   // "skill.md" is 8 chars
  const srcW = 7;   // "builtin" is 7 chars
  const catW = Math.max(8, ...skills.map((s) => s.frontmatter.category.length));
  const titleW = Math.max(5, ...skills.map((s) => s.frontmatter.title.length));

  const pad = (s: string, w: number) => s.padEnd(w);

  console.log('');
  console.log(
    chalk.bold(pad('ID', idW)) + '  ' +
    chalk.bold(pad('FORMAT', fmtW)) + '  ' +
    chalk.bold(pad('SOURCE', srcW)) + '  ' +
    chalk.bold(pad('CATEGORY', catW)) + '  ' +
    chalk.bold(pad('TITLE', titleW)) + '  ' +
    chalk.bold('DESCRIPTION')
  );
  console.log(chalk.dim('─'.repeat(idW + fmtW + srcW + catW + titleW + 54)));

  for (const skill of skills) {
    const { id, category, title, description } = skill.frontmatter;
    const desc = description.length > 54 ? description.slice(0, 54) + '…' : description;

    const fmtStr = skill.format === 'skill-md' ? 'skill.md' : 'legacy';
    const fmtColored = skill.format === 'skill-md'
      ? chalk.magenta(pad(fmtStr, fmtW))
      : chalk.dim(pad(fmtStr, fmtW));

    const srcColored = skill.source === 'local'
      ? chalk.green(pad(skill.source, srcW))
      : chalk.dim(pad(skill.source, srcW));

    console.log(
      chalk.cyan(pad(id, idW)) + '  ' +
      fmtColored + '  ' +
      srcColored + '  ' +
      chalk.yellow(pad(category, catW)) + '  ' +
      pad(title, titleW) + '  ' +
      chalk.dim(desc)
    );
  }

  const legacyCount = skills.filter((s) => s.format === 'legacy').length;
  const skillMdCount = skills.filter((s) => s.format === 'skill-md').length;
  const localCount = skills.filter((s) => s.source === 'local').length;

  const parts: string[] = [];
  if (legacyCount > 0) parts.push(`${legacyCount} legacy`);
  if (skillMdCount > 0) parts.push(`${skillMdCount} skill.md`);
  if (localCount > 0) parts.push(`${localCount} local`);
  const summary = parts.join(', ');

  console.log('');
  console.log(
    chalk.dim(`${skills.length} skills (${summary})  ·  agent-skill-kit show <id>  ·  agent-skill-kit use <id>`)
  );
  console.log('');
}
