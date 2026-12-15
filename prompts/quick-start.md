# Quick-start prompts

Use these prompts in your coding agent. Replace `<...>` with your details.

## New feature

Read `AGENTS.md` and the `.agents/skills/clarify/SKILL.md` skill. I want to build: <describe feature>. Start at clarification only. Do not create files or code yet. Follow the approval gates and stop after presenting the requirements summary.

After approving requirements:
- "Read and follow `.agents/skills/specify/SKILL.md`. Create the feature specification and stop for approval."
- "Read and follow `.agents/skills/plan/SKILL.md`. Inspect the codebase and create the technical plan and tasks. Do not edit code. Stop for approval."
- "Read and follow `.agents/skills/test-first/SKILL.md`. Present the test matrix first and wait for approval before writing tests."
- "Read and follow `.agents/skills/implement/SKILL.md`. Implement only the next approved task using TDD. Stop at the increment gate."
- "Read and follow `.agents/skills/review/SKILL.md`. Independently review the actual diff. Do not modify files."

## Bug fix

Read `AGENTS.md` and `.agents/skills/bugfix/SKILL.md`. Investigate this bug: <steps, actual result, expected result, environment>. Begin with reproduction and diagnosis only. Do not change production code. Stop for approval.

## Review existing changes

Read `AGENTS.md` and `.agents/skills/review/SKILL.md`. Review the current diff against <spec/bug report>. Review only; do not edit files or fix findings.

## Approval phrases

- `APPROVED: requirements`
- `APPROVED: spec`
- `APPROVED: plan`
- `APPROVED: tests`
- `APPROVED: T1` (or the exact task identifier)
- `APPROVED: review remediation` (authorizes fixing review findings, not merging)
- `ACCEPTED: <work item>` (human acceptance only)

Approval applies only to the named artifact or action. It does not authorize commits, pushes, merges, deployments, or unrelated work.
