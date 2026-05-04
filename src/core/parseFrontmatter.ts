export interface SkillFrontmatter {
  id: string;
  title: string;
  category: string;
  description: string;
  targets: string;
  variables: string[];
  safety_rules: string[];
  checks: string[];
  output_expectations: string[];
}

export interface ParsedSkill {
  frontmatter: SkillFrontmatter;
  body: string;
}

export function parseFrontmatter(content: string): ParsedSkill {
  const parts = content.split(/^---$/m);

  if (parts.length < 3) {
    throw new Error('Invalid skill format: missing --- frontmatter delimiters');
  }

  const yamlText = parts[1].trim();
  const body = parts.slice(2).join('---').trim();

  const raw: Record<string, string | string[]> = {};
  const lines = yamlText.split('\n');
  let currentListKey: string | null = null;

  for (const line of lines) {
    if (line.trim() === '') continue;

    if (/^  - /.test(line)) {
      if (currentListKey !== null) {
        (raw[currentListKey] as string[]).push(line.replace(/^  - /, '').trim());
      }
      continue;
    }

    const match = line.match(/^([a-z_]+):\s*(.*)/);
    if (match) {
      const key = match[1];
      const value = match[2].trim();
      if (value === '') {
        raw[key] = [];
        currentListKey = key;
      } else {
        raw[key] = value;
        currentListKey = null;
      }
    }
  }

  return {
    frontmatter: {
      id: (raw['id'] as string) || '',
      title: (raw['title'] as string) || '',
      category: (raw['category'] as string) || '',
      description: (raw['description'] as string) || '',
      targets: (raw['targets'] as string) || '',
      variables: (raw['variables'] as string[]) || [],
      safety_rules: (raw['safety_rules'] as string[]) || [],
      checks: (raw['checks'] as string[]) || [],
      output_expectations: (raw['output_expectations'] as string[]) || [],
    },
    body,
  };
}
