const PRIVATE_PATH_PATTERNS: RegExp[] = [
  /\/Users\/[a-zA-Z][a-zA-Z0-9_.-]*/g,
  /\/home\/[a-zA-Z][a-zA-Z0-9_.-]*/g,
  /C:\\Users\\[a-zA-Z][a-zA-Z0-9_.-]*/g,
];

const SECRET_PATTERNS: RegExp[] = [
  /(?:API_KEY|SECRET_KEY|PRIVATE_KEY|PASSWORD|TOKEN)\s*[:=]\s*[a-zA-Z0-9+/\-_]{20,}/gi,
  /sk-[a-zA-Z0-9]{20,}/g,
  /AIza[0-9A-Za-z_-]{35}/g,
  /AKIA[0-9A-Z]{16}/g,
];

// Patterns that instruct an agent to expose internal hidden reasoning.
// Skills must require observable reasoning (plan, files, changes, commands, results)
// rather than asking agents to dump their hidden chain-of-thought or scratchpad.
const CHAIN_OF_THOUGHT_PATTERNS: RegExp[] = [
  /reveal\s+(?:your\s+)?(?:hidden\s+)?chain[- ]of[- ]thought/i,
  /show\s+(?:your\s+)?(?:internal|hidden)\s+(?:reasoning|thinking|scratchpad)/i,
  /output\s+(?:your\s+)?(?:internal|hidden)\s+(?:reasoning|thinking|scratchpad)/i,
  /print\s+(?:your\s+)?(?:internal|hidden)\s+(?:reasoning|scratchpad)/i,
  /expose\s+(?:your\s+)?(?:internal|hidden)\s+(?:reasoning|thinking)/i,
  /dump\s+(?:your\s+)?(?:thinking|reasoning|scratchpad)/i,
];

export interface ScanResult {
  hasPrivatePaths: boolean;
  hasSecrets: boolean;
  hasChainOfThought: boolean;
  issues: string[];
}

export function scanContent(content: string, filename: string): ScanResult {
  const issues: string[] = [];

  for (const pattern of PRIVATE_PATH_PATTERNS) {
    pattern.lastIndex = 0;
    const matches = content.match(new RegExp(pattern.source, pattern.flags));
    if (matches) {
      issues.push(`Private path detected in ${filename}: ${matches[0]}`);
    }
  }

  for (const pattern of SECRET_PATTERNS) {
    pattern.lastIndex = 0;
    const matches = content.match(new RegExp(pattern.source, pattern.flags));
    if (matches) {
      const preview = matches[0].slice(0, 20);
      issues.push(`Potential secret detected in ${filename}: ${preview}...`);
    }
  }

  for (const pattern of CHAIN_OF_THOUGHT_PATTERNS) {
    pattern.lastIndex = 0;
    if (pattern.test(content)) {
      issues.push(
        `Prohibited chain-of-thought instruction detected in ${filename}. ` +
        `Use observable reasoning (Plan, Files inspected, Changes made, Commands run, Results) instead.`
      );
      break; // one CoT issue per file is enough
    }
  }

  return {
    hasPrivatePaths: issues.some((i) => i.includes('Private path')),
    hasSecrets: issues.some((i) => i.includes('secret')),
    hasChainOfThought: issues.some((i) => i.includes('chain-of-thought')),
    issues,
  };
}
