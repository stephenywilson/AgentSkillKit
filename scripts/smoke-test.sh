#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$PWD"
CLI="node $PROJECT_ROOT/dist/cli.js"

PASS=0
FAIL=0
TMPDIR_TEST=""

cleanup() {
  if [ -n "$TMPDIR_TEST" ] && [ -d "$TMPDIR_TEST" ]; then
    rm -rf "$TMPDIR_TEST"
  fi
}
trap cleanup EXIT

pass() { echo "  ✓ $1"; PASS=$((PASS + 1)); }
fail() { echo "  ✗ $1"; FAIL=$((FAIL + 1)); }
section() { echo ""; echo "[$1]"; }

echo ""
echo "AgentSkillKit Smoke Test"
echo "========================"

# ---------------------------------------------------------------
section "Build"
npm run build > /dev/null 2>&1 \
  && pass "npm run build succeeded" \
  || { fail "npm run build failed"; exit 1; }

# ---------------------------------------------------------------
section "Help"
$CLI --help > /dev/null 2>&1 \
  && pass "--help exits 0" \
  || fail "--help failed or exited non-zero"

# ---------------------------------------------------------------
section "Version"
VERSION_OUT=$($CLI --version 2>&1 || true)
echo "$VERSION_OUT" | grep -q "0.2.0" \
  && pass "--version shows 0.2.0" \
  || fail "--version output unexpected: $VERSION_OUT"

# ---------------------------------------------------------------
section "List (built-in only)"
LIST_OUT=$($CLI list 2>&1)
echo "$LIST_OUT" | grep -q "readme-audit" \
  && pass "list shows readme-audit" \
  || fail "list did not show readme-audit"

echo "$LIST_OUT" | grep -q "github-release-polish" \
  && pass "list shows github-release-polish" \
  || fail "list did not show github-release-polish"

echo "$LIST_OUT" | grep -q "security-privacy-scan" \
  && pass "list shows security-privacy-scan" \
  || fail "list did not show security-privacy-scan"

echo "$LIST_OUT" | grep -qi "source" \
  && pass "list shows SOURCE column" \
  || fail "list missing SOURCE column"

echo "$LIST_OUT" | grep -qi "builtin" \
  && pass "list marks built-in skills" \
  || fail "list does not mark built-in source"

# ---------------------------------------------------------------
section "Show"
SHOW_OUT=$($CLI show readme-audit 2>&1)
echo "$SHOW_OUT" | grep -q "README Audit" \
  && pass "show readme-audit shows title" \
  || fail "show readme-audit missing title"

echo "$SHOW_OUT" | grep -q "documentation" \
  && pass "show readme-audit shows category" \
  || fail "show readme-audit missing category"

echo "$SHOW_OUT" | grep -q "project_path" \
  && pass "show readme-audit shows variable project_path" \
  || fail "show readme-audit missing variable project_path"

echo "$SHOW_OUT" | grep -qi "source" \
  && pass "show displays source" \
  || fail "show does not display source"

# ---------------------------------------------------------------
section "Use — variable substitution"
USE_OUT=$($CLI use github-release-polish \
  --var project_path=/tmp/example \
  --var repo_url=https://github.com/example/repo \
  --var version=0.2.0 2>/dev/null)

echo "$USE_OUT" | grep -q "/tmp/example" \
  && pass "use renders project_path correctly" \
  || fail "use did not substitute project_path"

echo "$USE_OUT" | grep -q "https://github.com/example/repo" \
  && pass "use renders repo_url correctly" \
  || fail "use did not substitute repo_url"

echo "$USE_OUT" | grep -q "0.2.0" \
  && pass "use renders version correctly" \
  || fail "use did not substitute version"

echo "$USE_OUT" | grep -q "{{project_path}}" \
  && fail "use left {{project_path}} placeholder unreplaced" \
  || pass "no unreplaced {{project_path}} in output"

# ---------------------------------------------------------------
section "Use — missing variable warning"
WARN_OUT=$($CLI use readme-audit 2>&1 1>/dev/null || true)
echo "$WARN_OUT" | grep -qi "missing\|variable\|warn" \
  && pass "use warns about missing variables" \
  || fail "use did not warn about missing variables"

# ---------------------------------------------------------------
section "Use — unknown skill"
$CLI use nonexistent-skill-xyz > /dev/null 2>&1 \
  && fail "use nonexistent-skill-xyz should have failed" \
  || pass "use unknown skill correctly exits non-zero"

# ---------------------------------------------------------------
section "Validate (built-in only)"
VALIDATE_OUT=$($CLI validate 2>&1)
echo "$VALIDATE_OUT" | grep -q "passed" \
  && pass "validate reports all built-in skills passed" \
  || fail "validate did not report pass — check skill files"

# ---------------------------------------------------------------
section "Local custom skills (init / list / show / use / validate in temp project)"
TMPDIR_TEST=$(mktemp -d -t agent-skill-kit-smoke.XXXXXX)
cd "$TMPDIR_TEST"

$CLI init > /dev/null 2>&1 \
  && pass "init succeeded in temp project" \
  || fail "init failed in temp project"

[ -f ".agent-skill-kit/config.json" ] \
  && pass ".agent-skill-kit/config.json created" \
  || fail ".agent-skill-kit/config.json not created"

[ -f ".agent-skill-kit/skills/example-custom-skill.md" ] \
  && pass ".agent-skill-kit/skills/example-custom-skill.md created" \
  || fail "example-custom-skill.md not created"

[ -d ".agent-skill-kit/workflows" ] \
  && pass ".agent-skill-kit/workflows/ created" \
  || fail "workflows/ not created"

[ -d ".agent-skill-kit/rules" ] \
  && pass ".agent-skill-kit/rules/ created" \
  || fail "rules/ not created"

# Re-run init without --force should not overwrite (warns about existing files)
SECOND_INIT=$($CLI init 2>&1 || true)
echo "$SECOND_INIT" | grep -q "already exists" \
  && pass "init without --force does not overwrite existing files" \
  || fail "init without --force should warn about existing files"

# list should show the local skill
LOCAL_LIST=$($CLI list 2>&1)
echo "$LOCAL_LIST" | grep -q "example-custom-skill" \
  && pass "list includes example-custom-skill" \
  || fail "list does not include example-custom-skill"

echo "$LOCAL_LIST" | grep -q "local" \
  && pass "list marks the local source" \
  || fail "list does not mark local source"

echo "$LOCAL_LIST" | grep -q "github-release-polish" \
  && pass "list still shows built-in skills alongside local" \
  || fail "list lost built-in skills when local skills present"

# show should work for the local skill
LOCAL_SHOW=$($CLI show example-custom-skill 2>&1)
echo "$LOCAL_SHOW" | grep -q "Example Custom Skill" \
  && pass "show example-custom-skill works" \
  || fail "show example-custom-skill failed"

echo "$LOCAL_SHOW" | grep -q "local" \
  && pass "show indicates local source" \
  || fail "show does not indicate local source"

# use should render the local skill with variables
LOCAL_USE=$($CLI use example-custom-skill --var project_path=/tmp/cs-test 2>/dev/null)
echo "$LOCAL_USE" | grep -q "/tmp/cs-test" \
  && pass "use renders local skill with variables" \
  || fail "use did not substitute variables in local skill"

echo "$LOCAL_USE" | grep -q "{{project_path}}" \
  && fail "use left {{project_path}} unreplaced in local skill" \
  || pass "local skill body has no unreplaced {{project_path}}"

# validate should validate both built-in and local
LOCAL_VALIDATE=$($CLI validate 2>&1)
echo "$LOCAL_VALIDATE" | grep -qi "passed" \
  && pass "validate passes with local skill present" \
  || fail "validate failed with local skill: $LOCAL_VALIDATE"

echo "$LOCAL_VALIDATE" | grep -qi "local" \
  && pass "validate output mentions local skills" \
  || fail "validate output does not mention local skills"

# Local override warning: copy a built-in skill id locally
cat > .agent-skill-kit/skills/readme-audit.md <<'EOF'
---
id: readme-audit
title: Local README Audit Override
category: documentation
description: Local override of the built-in readme-audit skill.
targets: Claude Code
variables:
  - project_path
safety_rules:
  - Only work inside {{project_path}}
checks:
  - Local override check
output_expectations:
  - Local override expectation
---

This is a local override of the built-in readme-audit skill. Work inside {{project_path}} and report what was changed in detail in a structured format that includes file names, line numbers, and a short summary of every modification applied.
EOF

OVERRIDE_LIST=$($CLI list 2>&1)
echo "$OVERRIDE_LIST" | grep -q "local skill overrides built-in skill: readme-audit" \
  && pass "list warns about local override of built-in skill" \
  || fail "list did not warn about local override"

OVERRIDE_SHOW=$($CLI show readme-audit 2>&1)
echo "$OVERRIDE_SHOW" | grep -q "Local README Audit Override" \
  && pass "show resolves to local override when id collides" \
  || fail "show did not resolve to local override"

cd "$PROJECT_ROOT"

# ---------------------------------------------------------------
section "SKILL.md skills — list visibility"
SKILLMD_LIST=$($CLI list 2>&1)

for skill_id in repo-public-release-audit bug-fix-loop security-secret-scan chrome-extension-qa ai-code-review npm-package-release-check github-readme-polish x-launch-post; do
  echo "$SKILLMD_LIST" | grep -q "$skill_id" \
    && pass "list shows SKILL.md skill: $skill_id" \
    || fail "list missing SKILL.md skill: $skill_id"
done

echo "$SKILLMD_LIST" | grep -qi "skill.md" \
  && pass "list shows skill.md format column" \
  || fail "list does not show skill.md format"

echo "$SKILLMD_LIST" | grep -qi "format" \
  && pass "list shows FORMAT column header" \
  || fail "list missing FORMAT column header"

# ---------------------------------------------------------------
section "SKILL.md skills — validate"
SKILLMD_VALIDATE=$($CLI validate 2>&1)

echo "$SKILLMD_VALIDATE" | grep -q "SKILL.md" \
  && pass "validate reports SKILL.md section" \
  || fail "validate does not mention SKILL.md"

# Count SKILL.md lines with ✓ — expect at least 8
SKILLMD_PASS_COUNT=$(echo "$SKILLMD_VALIDATE" | grep -c "SKILL.md$" || true)
[ "$SKILLMD_PASS_COUNT" -ge 8 ] \
  && pass "validate passes all 8 SKILL.md skills ($SKILLMD_PASS_COUNT found)" \
  || fail "validate shows fewer SKILL.md passes than expected (found $SKILLMD_PASS_COUNT)"

# ---------------------------------------------------------------
section "SKILL.md skills — show and use"
SKILLMD_SHOW=$($CLI show bug-fix-loop 2>&1)
echo "$SKILLMD_SHOW" | grep -q "Bug Fix Loop" \
  && pass "show bug-fix-loop shows title" \
  || fail "show bug-fix-loop missing title"

echo "$SKILLMD_SHOW" | grep -qi "skill.md\|skill-md" \
  && pass "show bug-fix-loop indicates skill.md format" \
  || fail "show bug-fix-loop does not indicate format"

# use should render SKILL.md body with variable substitution
SKILLMD_USE=$($CLI use security-secret-scan --var project_path=/tmp/sec-test 2>/dev/null)
echo "$SKILLMD_USE" | grep -q "/tmp/sec-test" \
  && pass "use security-secret-scan renders project_path correctly" \
  || fail "use security-secret-scan did not substitute project_path"

# ---------------------------------------------------------------
# Privacy scan targets src/, docs/, README.md, package.json, tsconfig.json,
# CONTRIBUTING.md, SECURITY.md. Skills handled by validate. Scripts excluded
# (smoke-test.sh references these patterns as search literals).
section "Privacy scan — no private paths in source files"
PRIVATE_FOUND=$(grep -rn "/Users/[a-zA-Z]" \
  README.md docs/ src/ package.json tsconfig.json CONTRIBUTING.md SECURITY.md 2>/dev/null \
  | grep -v "^Binary" || true)
[ -z "$PRIVATE_FOUND" ] \
  && pass "no private local paths found in source files" \
  || { fail "private paths found: $PRIVATE_FOUND"; }

# ---------------------------------------------------------------
section "Privacy scan — no hardcoded API keys in source"
for pattern in "OPENAI_API_KEY" "ANTHROPIC_API_KEY"; do
  FOUND=$(grep -rn "$pattern" \
    src/ package.json tsconfig.json 2>/dev/null || true)
  [ -z "$FOUND" ] \
    && pass "no $pattern found in source" \
    || fail "$pattern found in source: $FOUND"
done

# ---------------------------------------------------------------
echo ""
echo "========================"
echo "Results: $PASS passed, $FAIL failed"
echo ""

if [ "$FAIL" -eq 0 ]; then
  echo "All smoke tests passed."
  exit 0
else
  echo "Some smoke tests failed."
  exit 1
fi
