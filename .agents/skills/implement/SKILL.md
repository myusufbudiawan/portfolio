---
name: implement
description: Implement an approved feature or fix incrementally using the approved plan and red-green-refactor TDD cycle.
---

# Implement incrementally

## Inputs
Read `AGENTS.md`, approved `spec.md`, `plan.md`, `tasks.md`, and test evidence.

## Procedure
1. Confirm the task is approved and the relevant tests exist.
2. Select the smallest incomplete task. State the intended change before editing.
3. Inspect current code and preserve unrelated user changes.
4. Implement the minimum production change needed.
5. Run the focused tests, then relevant regression tests.
6. Refactor only after tests pass; rerun tests after refactoring.
7. Update task status with evidence, not assumptions.
8. Report changed files, behaviour, commands, results, and remaining risks.

## Increment gates
After each small, coherent task:
- show the diff summary;
- show test evidence;
- identify the next task;
- stop for human approval unless the human previously approved a clearly bounded batch.

## Stop conditions
Stop and ask for a decision if:
- the approved spec is incomplete or contradictory;
- the plan requires a material change;
- a new dependency, schema migration, API contract change, or broad refactor is needed but was not approved;
- tests cannot be run or fail for an unrelated/environmental reason;
- existing user changes may be overwritten.

## Prohibited
Do not commit, push, merge, deploy, alter secrets, perform destructive data operations, or expand scope without explicit permission.

## Completion
Do not declare the feature done merely because code was written. All applicable acceptance criteria must have verification evidence. When implementation tasks are complete, request the independent `review` stage.
