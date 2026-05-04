import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import { parseFrontmatter } from '../core/parseFrontmatter';
import { scanContent } from '../core/scan';
import { getBuiltinSkillsDir, getLocalSkillsDir } from '../core/paths';
import { logger } from '../utils/logger';
import { SkillSource } from '../core/loadSkill';

const REQUIRED_FIELDS = ['id', 'title', 'category', 'description', 'targets'];

interface ValidationContext {
  source: SkillSource;
  dir: string;
  file: string;
}

function validateFile(ctx: ValidationContext): string[] {
  const filePath = path.join(ctx.dir, ctx.file);
  const raw = fs.readFileSync(filePath, 'utf-8');
  const issues: string[] = [];

  let parsed;
  try {
    parsed = parseFrontmatter(raw);
  } catch (e: any) {
    return [`Parse error: ${e.message}`];
  }

  const { frontmatter, body } = parsed;

  for (const field of REQUIRED_FIELDS) {
    if (!frontmatter[field as keyof typeof frontmatter]) {
      issues.push(`Missing required frontmatter field: "${field}"`);
    }
  }

  if (!body || body.trim().length < 100) {
    issues.push('Body is empty or too short (minimum 100 characters)');
  }

  const varRegex = /\{\{([a-z_]+)\}\}/g;
  let match: RegExpExecArray | null;
  const usedVars = new Set<string>();
  while ((match = varRegex.exec(body)) !== null) {
    usedVars.add(match[1]);
  }
  const declaredVars = frontmatter.variables ?? [];
  for (const v of usedVars) {
    if (!declaredVars.includes(v)) {
      issues.push(`{{${v}}} used in body but not declared in frontmatter variables`);
    }
  }

  const scan = scanContent(raw, ctx.file);
  issues.push(...scan.issues);

  return issues;
}

function validateDir(dir: string, source: SkillSource, label: string): { checked: number; issues: number } {
  if (!fs.existsSync(dir)) {
    return { checked: 0, issues: 0 };
  }

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();

  if (files.length === 0) {
    return { checked: 0, issues: 0 };
  }

  console.log(chalk.bold(label));

  let totalIssues = 0;

  for (const file of files) {
    const issues = validateFile({ source, dir, file });

    if (issues.length === 0) {
      console.log(`  ${chalk.green('✓')} ${chalk.dim(file)}`);
    } else {
      console.log(`  ${chalk.red('✗')} ${file}`);
      for (const issue of issues) {
        console.log(`      ${chalk.yellow('→')} ${issue}`);
      }
      totalIssues += issues.length;
    }
  }

  console.log('');
  return { checked: files.length, issues: totalIssues };
}

export function runValidate(): void {
  console.log('');
  console.log(chalk.bold('Validating skills...'));
  console.log('');

  const builtinDir = getBuiltinSkillsDir();
  if (!fs.existsSync(builtinDir)) {
    logger.error(`Built-in skills directory not found: ${builtinDir}`);
    process.exit(1);
  }

  const builtinResult = validateDir(builtinDir, 'builtin', 'Built-in skills:');

  const localDir = getLocalSkillsDir();
  const localResult = validateDir(localDir, 'local', 'Local skills (' + localDir + '):');

  const totalChecked = builtinResult.checked + localResult.checked;
  const totalIssues = builtinResult.issues + localResult.issues;

  if (localResult.checked === 0 && fs.existsSync(localDir)) {
    logger.info('No local skills found in .agent-skill-kit/skills/');
    console.log('');
  }

  if (totalIssues === 0) {
    const summary = localResult.checked > 0
      ? `All ${totalChecked} skills passed validation (${builtinResult.checked} built-in, ${localResult.checked} local).`
      : `All ${totalChecked} built-in skills passed validation.`;
    logger.success(summary);
  } else {
    logger.error(`${totalIssues} issue${totalIssues !== 1 ? 's' : ''} found across ${totalChecked} skills.`);
    process.exit(1);
  }

  console.log('');
}
