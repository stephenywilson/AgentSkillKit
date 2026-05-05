import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import { parseFrontmatter } from '../core/parseFrontmatter';
import { scanContent } from '../core/scan';
import { getBuiltinSkillsDir, getLocalSkillsDir } from '../core/paths';
import { logger } from '../utils/logger';
import { SkillSource } from '../core/loadSkill';

const REQUIRED_FIELDS = ['id', 'title', 'category', 'description', 'targets'];
const SKILL_MD_REQUIRED_FIELDS = ['name', 'description'];

// ─── Legacy flat-file skill validation ───────────────────────────────────────

interface ValidationContext {
  source: SkillSource;
  dir: string;
  file: string;
}

function validateLegacyFile(ctx: ValidationContext): string[] {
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

function validateLegacyDir(
  dir: string,
  source: SkillSource,
  label: string
): { checked: number; issues: number } {
  if (!fs.existsSync(dir)) {
    return { checked: 0, issues: 0 };
  }

  const files = fs.readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !fs.statSync(path.join(dir, f)).isDirectory())
    .sort();

  if (files.length === 0) {
    return { checked: 0, issues: 0 };
  }

  console.log(chalk.bold(label));

  let totalIssues = 0;

  for (const file of files) {
    const issues = validateLegacyFile({ source, dir, file });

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

// ─── SKILL.md directory-format validation ────────────────────────────────────

function parseSkillMdFrontmatter(content: string): Record<string, string> | null {
  const parts = content.split(/^---$/m);
  if (parts.length < 3) return null;

  const yamlText = parts[1].trim();
  const result: Record<string, string> = {};

  for (const line of yamlText.split('\n')) {
    const match = line.match(/^([a-z_]+):\s*(.*)/);
    if (match) {
      result[match[1]] = match[2].trim();
    }
  }
  return result;
}

function validateSkillMdFile(filePath: string): string[] {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const issues: string[] = [];
  const shortName = path.relative(process.cwd(), filePath);

  if (!raw.startsWith('---')) {
    issues.push('Missing YAML frontmatter (file must start with ---)');
    return issues;
  }

  const fm = parseSkillMdFrontmatter(raw);
  if (!fm) {
    issues.push('Could not parse YAML frontmatter');
    return issues;
  }

  for (const field of SKILL_MD_REQUIRED_FIELDS) {
    if (!fm[field] || fm[field].trim() === '') {
      issues.push(`Missing required frontmatter field: "${field}"`);
    }
  }

  const body = raw.split(/^---$/m).slice(2).join('---').trim();
  if (body.length < 100) {
    issues.push('Body is empty or too short (minimum 100 characters)');
  }

  const scan = scanContent(raw, shortName);
  issues.push(...scan.issues);

  return issues;
}

function validateSkillMdDirs(skillsDir: string): { checked: number; issues: number } {
  if (!fs.existsSync(skillsDir)) return { checked: 0, issues: 0 };

  const dirs = fs.readdirSync(skillsDir).filter((entry) => {
    const full = path.join(skillsDir, entry);
    return fs.statSync(full).isDirectory();
  });

  const skillMdDirs = dirs.filter((d) =>
    fs.existsSync(path.join(skillsDir, d, 'SKILL.md'))
  );

  if (skillMdDirs.length === 0) return { checked: 0, issues: 0 };

  console.log(chalk.bold('SKILL.md skills (directory format):'));

  let totalIssues = 0;

  for (const dir of skillMdDirs.sort()) {
    const filePath = path.join(skillsDir, dir, 'SKILL.md');
    const issues = validateSkillMdFile(filePath);
    const label = `${dir}/SKILL.md`;

    if (issues.length === 0) {
      console.log(`  ${chalk.green('✓')} ${chalk.dim(label)}`);
    } else {
      console.log(`  ${chalk.red('✗')} ${label}`);
      for (const issue of issues) {
        console.log(`      ${chalk.yellow('→')} ${issue}`);
      }
      totalIssues += issues.length;
    }
  }

  console.log('');
  return { checked: skillMdDirs.length, issues: totalIssues };
}

// ─── Main validate command ────────────────────────────────────────────────────

export function runValidate(): void {
  console.log('');
  console.log(chalk.bold('Validating skills...'));
  console.log('');

  const builtinDir = getBuiltinSkillsDir();
  if (!fs.existsSync(builtinDir)) {
    logger.error(`Built-in skills directory not found: ${builtinDir}`);
    process.exit(1);
  }

  const builtinResult = validateLegacyDir(builtinDir, 'builtin', 'Built-in skills (legacy format):');
  const skillMdResult = validateSkillMdDirs(builtinDir);

  const localDir = getLocalSkillsDir();
  const localResult = validateLegacyDir(localDir, 'local', `Local skills (${localDir}):`);

  if (localResult.checked === 0 && fs.existsSync(localDir)) {
    logger.info('No local skills found in .agent-skill-kit/skills/');
    console.log('');
  }

  const totalChecked = builtinResult.checked + skillMdResult.checked + localResult.checked;
  const totalIssues = builtinResult.issues + skillMdResult.issues + localResult.issues;

  if (totalIssues === 0) {
    const parts: string[] = [];
    if (builtinResult.checked > 0) parts.push(`${builtinResult.checked} legacy`);
    if (skillMdResult.checked > 0) parts.push(`${skillMdResult.checked} SKILL.md`);
    if (localResult.checked > 0) parts.push(`${localResult.checked} local`);
    const summary = parts.length > 0 ? ` (${parts.join(', ')})` : '';
    logger.success(`All ${totalChecked} skill${totalChecked !== 1 ? 's' : ''} passed validation${summary}.`);
  } else {
    logger.error(
      `${totalIssues} issue${totalIssues !== 1 ? 's' : ''} found across ${totalChecked} skills.`
    );
    process.exit(1);
  }

  console.log('');
}
