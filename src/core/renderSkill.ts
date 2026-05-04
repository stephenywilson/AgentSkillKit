export function renderSkill(body: string, vars: Record<string, string>): string {
  let rendered = body;
  for (const [key, value] of Object.entries(vars)) {
    const placeholder = `{{${key}}}`;
    rendered = rendered.split(placeholder).join(value);
  }
  return rendered;
}

export function findMissingVars(
  body: string,
  declaredVars: string[],
  providedVars: Record<string, string>
): string[] {
  return declaredVars.filter(
    (v) => !providedVars[v] && body.includes(`{{${v}}}`)
  );
}
