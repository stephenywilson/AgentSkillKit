import * as path from 'path';

// dist/core/paths.js -> ../../skills = project root /skills
export function getBuiltinSkillsDir(): string {
  return path.resolve(__dirname, '..', '..', 'skills');
}

export function getLocalSkillsDir(cwd?: string): string {
  return path.join(cwd ?? process.cwd(), '.agent-skill-kit', 'skills');
}

export function getLocalConfigDir(cwd?: string): string {
  return path.join(cwd ?? process.cwd(), '.agent-skill-kit');
}
