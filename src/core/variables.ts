export function parseVars(varArgs: string[]): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const v of varArgs) {
    const idx = v.indexOf('=');
    if (idx === -1) {
      throw new Error(`Invalid --var format: "${v}" — expected key=value`);
    }
    const key = v.slice(0, idx).trim();
    const value = v.slice(idx + 1);
    if (!key) {
      throw new Error(`Empty key in --var: "${v}"`);
    }
    vars[key] = value;
  }
  return vars;
}
