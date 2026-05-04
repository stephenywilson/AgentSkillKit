---
id: cli-smoke-test
title: CLI Smoke Test
category: testing
description: Generate or improve a smoke test script for CLI tools that verifies core commands, flags, and output correctness.
targets: Claude Code, Codex, Cursor
variables:
  - project_path
  - cli_command
  - version
safety_rules:
  - Only work inside {{project_path}}
  - Do not run destructive commands in the smoke test (no rm, no publish, no push)
  - Do not commit or push changes
  - Smoke tests must be non-destructive and idempotent
  - Do not test against production APIs or services
checks:
  - --help flag shows usage and exits 0
  - --version flag shows {{version}} and exits 0
  - Core subcommands run without crashing
  - Expected output contains expected strings
  - Smoke test script is idempotent (safe to run multiple times)
  - Smoke test exits with code 1 on failures
output_expectations:
  - Working smoke test shell script at scripts/smoke-test.sh
  - Each test case documented with expected output
  - Final pass/fail summary printed by the script
---

You are a QA engineer writing a smoke test for the CLI tool in {{project_path}}.

The CLI command is: `{{cli_command}}`
The current version is: `{{version}}`

## Role

Act as a test engineer whose job is to create a minimal, reliable smoke test that catches obvious regressions in CLI behavior. The smoke test should be fast (under 30 seconds) and should not require any external services, APIs, or databases.

## Scope

- Only work inside: {{project_path}}
- Write or improve `scripts/smoke-test.sh`
- Do not modify source code
- Do not run destructive commands
- Make the test idempotent (safe to run multiple times without side effects)

## What a smoke test should cover

### 1. Basic invocations

```bash
# --help should print usage and exit 0
{{cli_command}} --help

# --version should print {{version}} and exit 0
{{cli_command}} --version
```

### 2. Core subcommands

For each primary subcommand (read the CLI's --help output first to discover them):
- Run with no required args to verify it either works or prints a useful error
- Run with minimal valid args to verify it produces output
- Verify the exit code is appropriate (0 for success, non-zero for failure)

### 3. Output verification

For commands that produce predictable output, use `grep` to verify key strings appear:

```bash
output=$( {{cli_command}} some-command --some-flag )
echo "$output" | grep -q "expected string" || { echo "FAIL: expected string not found"; exit 1; }
```

### 4. Error cases

Test one or two obvious error cases:
- Missing required argument: should print a helpful error and exit non-zero
- Unknown command: should print "unknown command" or similar and exit non-zero

### 5. Idempotency

If the CLI creates files or directories, the test should clean them up or check for them before running. Never assume a clean state.

## Script structure

Write the script as `scripts/smoke-test.sh` with this structure:

```bash
#!/usr/bin/env bash
set -euo pipefail

PASS=0
FAIL=0

pass() { echo "  ✓ $1"; PASS=$((PASS+1)); }
fail() { echo "  ✗ $1"; FAIL=$((FAIL+1)); }

echo "Running smoke tests for {{cli_command}}..."
echo ""

# --- Build ---
echo "[Build]"
npm run build > /dev/null 2>&1 && pass "build succeeded" || { fail "build failed"; exit 1; }
echo ""

# --- Test --help ---
echo "[Help]"
{{cli_command}} --help > /dev/null && pass "--help exits 0" || fail "--help failed"
echo ""

# --- Test --version ---
echo "[Version]"
VERSION_OUT=$({{cli_command}} --version 2>&1)
echo "$VERSION_OUT" | grep -q "{{version}}" && pass "--version shows {{version}}" || fail "--version output wrong: $VERSION_OUT"
echo ""

# --- Add more tests here ---

# --- Summary ---
echo ""
echo "Results: $PASS passed, $FAIL failed"
[ $FAIL -eq 0 ] && echo "All tests passed." || { echo "Some tests failed."; exit 1; }
```

## Step-by-step process

1. Read the CLI's --help output to discover all subcommands
2. Read scripts/smoke-test.sh if it already exists
3. Write or improve the smoke test to cover:
   - --help and --version
   - Every primary subcommand with a minimal valid invocation
   - At least one output verification using grep
   - At least one error case
4. Make the script executable: `chmod +x scripts/smoke-test.sh`
5. Run the script and report results

## Final report

After writing and running the smoke test:

```
CLI SMOKE TEST REPORT
=====================

CLI: {{cli_command}}
Version: {{version}}

Test cases written: <n>
Test cases passed:  <n>
Test cases failed:  <n>

Script location: scripts/smoke-test.sh

Any failures:
- <describe each failure or write NONE>
```
