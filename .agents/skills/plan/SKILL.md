---
name: plan
description: Inspect the existing codebase and create a small technical implementation plan for an approved specification or bug fix.
---

# Plan implementation

## Inputs
Read `AGENTS.md`, the approved `spec.md` (or approved bug diagnosis), and relevant project documentation. Inspect the current code and `git status`.

## Procedure
1. Trace the existing flow related to the requirement.
2. Identify existing patterns, boundaries, dependencies, and test infrastructure.
3. Identify likely files/modules to change. Verify paths exist where possible; label uncertain paths as candidates.
4. Describe the smallest viable technical approach.
5. Identify data/API/interface changes, migration implications, permissions, and compatibility risks.
6. Define a test strategy with appropriate levels: unit, integration, API, UI/E2E. Do not default to E2E for everything.
7. Break work into small ordered tasks, each with a clear outcome and verification.
8. Identify risks, unknowns, and decisions requiring the human.
9. Save `plan.md` and `tasks.md` under `specs/<work-item>/`.

## Constraints
- Do not edit production code or tests.
- Do not add dependencies.
- Do not redesign unrelated areas.
- Do not assume the current architecture from framework conventions; inspect the repository.

## Gate
Present the plan, task breakdown, affected areas, risks, and test strategy. Stop at G2 and request `APPROVED: plan`.
