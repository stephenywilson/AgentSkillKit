import * as fs from 'fs';
import * as path from 'path';
import { parseFrontmatter, SkillFrontmatter } from './parseFrontmatter';
import { getBuiltinSkillsDir, getLocalSkillsDir } from './paths';

export type SkillSource = 'builtin' | 'local';

export interface LoadedSkill {
  frontmatter: SkillFrontmatter;
  body: string;
  source: SkillSource;
  filePath: string;
}

export interface LoadOptions {
  cwd?: string;
  onOverride?: (id: string) => void;
}

function loadSkillsFromDir(dir: string, source: SkillSource): LoadedSkill[] {
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();

  return files.map((f) => {
    const filePath = path.join(dir, f);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = parseFrontmatter(raw);
    return { ...parsed, source, filePath };
  });
}

export function listAllSkills(options: LoadOptions = {}): LoadedSkill[] {
  const builtins = loadSkillsFromDir(getBuiltinSkillsDir(), 'builtin');
  const locals = loadSkillsFromDir(getLocalSkillsDir(options.cwd), 'local');

  const merged = new Map<string, LoadedSkill>();

  for (const skill of builtins) {
    merged.set(skill.frontmatter.id, skill);
  }

  for (const skill of locals) {
    const id = skill.frontmatter.id;
    if (merged.has(id) && options.onOverride) {
      options.onOverride(id);
    }
    merged.set(id, skill);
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

// Returns ALL skills including local ones that override built-ins,
// without de-duplication. Used by validate to verify each file individually.
export function loadAllSkillFiles(cwd?: string): LoadedSkill[] {
  const builtins = loadSkillsFromDir(getBuiltinSkillsDir(), 'builtin');
  const locals = loadSkillsFromDir(getLocalSkillsDir(cwd), 'local');
  return [...builtins, ...locals];
}
