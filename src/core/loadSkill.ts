import * as fs from 'fs';
import * as path from 'path';
import { parseFrontmatter, SkillFrontmatter } from './parseFrontmatter';
import { getBuiltinSkillsDir, getLocalSkillsDir } from './paths';

export type SkillSource = 'builtin' | 'local';
export type SkillFormat = 'legacy' | 'skill-md';

export interface LoadedSkill {
  frontmatter: SkillFrontmatter;
  body: string;
  source: SkillSource;
  format: SkillFormat;
  filePath: string;
}

export interface LoadOptions {
  cwd?: string;
  onOverride?: (id: string) => void;
}

// Extract {{variable}} placeholders used in body text.
function extractVarsFromBody(body: string): string[] {
  const vars = new Set<string>();
  const regex = /\{\{([a-z_]+)\}\}/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(body)) !== null) {
    vars.add(m[1]);
  }
  return Array.from(vars).sort();
}

// ─── Legacy flat-file skills ─────────────────────────────────────────────────

function loadLegacySkillsFromDir(dir: string, source: SkillSource): LoadedSkill[] {
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !fs.statSync(path.join(dir, f)).isDirectory())
    .sort();

  return files.map((f) => {
    const filePath = path.join(dir, f);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = parseFrontmatter(raw);
    return { ...parsed, source, format: 'legacy' as const, filePath };
  });
}

// ─── SKILL.md directory-format skills ────────────────────────────────────────

function parseSkillMdFm(content: string): Record<string, string> {
  const parts = content.split(/^---$/m);
  if (parts.length < 3) return {};
  const result: Record<string, string> = {};
  for (const line of parts[1].split('\n')) {
    const m = line.match(/^([a-z_]+):\s*(.*)/);
    if (m) result[m[1]] = m[2].trim();
  }
  return result;
}

function loadSkillMdFromDir(dir: string, source: SkillSource): LoadedSkill[] {
  if (!fs.existsSync(dir)) return [];

  const subdirs = fs.readdirSync(dir).filter((entry) => {
    const full = path.join(dir, entry);
    return fs.statSync(full).isDirectory() && fs.existsSync(path.join(full, 'SKILL.md'));
  });

  return subdirs.sort().map((dirName) => {
    const filePath = path.join(dir, dirName, 'SKILL.md');
    const raw = fs.readFileSync(filePath, 'utf-8');
    const fm = parseSkillMdFm(raw);
    const bodyParts = raw.split(/^---$/m);
    const body = bodyParts.length >= 3 ? bodyParts.slice(2).join('---').trim() : raw;

    const frontmatter: SkillFrontmatter = {
      id: dirName,
      title: fm['name'] || dirName,
      category: fm['category'] || 'workflow',
      description: fm['description'] || '',
      targets: fm['targets'] || 'Claude Code, Codex, Cursor',
      variables: extractVarsFromBody(body),
      safety_rules: [],
      checks: [],
      output_expectations: [],
    };

    return { frontmatter, body, source, format: 'skill-md' as const, filePath };
  });
}

// ─── Merged listing ───────────────────────────────────────────────────────────

function mergeSkillMaps(
  base: LoadedSkill[],
  overrides: LoadedSkill[],
  onOverride?: (id: string) => void
): Map<string, LoadedSkill> {
  const map = new Map<string, LoadedSkill>();
  for (const s of base) map.set(s.frontmatter.id, s);
  for (const s of overrides) {
    if (map.has(s.frontmatter.id) && onOverride) onOverride(s.frontmatter.id);
    map.set(s.frontmatter.id, s);
  }
  return map;
}

export function listAllSkills(options: LoadOptions = {}): LoadedSkill[] {
  const builtinDir = getBuiltinSkillsDir();
  const localDir = getLocalSkillsDir(options.cwd);

  // Load built-ins: legacy flat-files, then SKILL.md dirs (SKILL.md wins on same ID)
  const builtinLegacy = loadLegacySkillsFromDir(builtinDir, 'builtin');
  const builtinSkillMd = loadSkillMdFromDir(builtinDir, 'builtin');
  const builtinMap = mergeSkillMaps(builtinLegacy, builtinSkillMd);

  // Load local skills and apply on top
  const localLegacy = loadLegacySkillsFromDir(localDir, 'local');
  const localSkillMd = loadSkillMdFromDir(localDir, 'local');
  const allLocals = [...localLegacy, ...localSkillMd];

  const merged = new Map<string, LoadedSkill>(builtinMap);
  for (const s of allLocals) {
    if (merged.has(s.frontmatter.id) && options.onOverride) {
      options.onOverride(s.frontmatter.id);
    }
    merged.set(s.frontmatter.id, s);
  }

  return Array.from(merged.values()).sort((a, b) =>
    a.frontmatter.id.localeCompare(b.frontmatter.id)
  );
}

export function loadSkill(id: string, options: LoadOptions = {}): LoadedSkill {
  const all = listAllSkills(options);
  const found = all.find((s) => s.frontmatter.id === id);

  if (!found) {
    throw new Error(
      `Skill not found: "${id}"\nRun "agent-skill-kit list" to see available skills.`
    );
  }

  return found;
}

// Returns every skill file independently (no deduplication). Used by validate.
export function loadAllSkillFiles(cwd?: string): LoadedSkill[] {
  const builtinDir = getBuiltinSkillsDir();
  const localDir = getLocalSkillsDir(cwd);
  return [
    ...loadLegacySkillsFromDir(builtinDir, 'builtin'),
    ...loadSkillMdFromDir(builtinDir, 'builtin'),
    ...loadLegacySkillsFromDir(localDir, 'local'),
    ...loadSkillMdFromDir(localDir, 'local'),
  ];
}
