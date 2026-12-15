---
name: specify
description: Create a concise, testable feature specification from requirements that the human has approved.
---

# Specify a feature

## Inputs
Use the human-approved clarification summary. Read `AGENTS.md` and `templates/spec-template.md`.

## Procedure
1. Restate the problem and intended outcome without changing scope.
2. Define actors, preconditions, main behaviour, alternate flows, validation, and failure behaviour.
3. Write acceptance criteria as observable outcomes. Use Given/When/Then when it improves clarity.
4. Include permission, data integrity, and compatibility expectations where relevant.
5. Mark unresolved decisions explicitly; do not invent answers.
6. Check that each requirement has at least one verifiable acceptance criterion.
7. Save to `specs/<work-item>/spec.md`.

## Quality checks
- Requirements describe WHAT, not implementation details.
- Criteria are independently testable where practical.
- No criterion contradicts another.
- Out-of-scope items are explicit.
- Assumptions are visible.

## Gate
Present the complete spec and a short list of unresolved questions. Stop at G1 and request `APPROVED: spec`. Do not create a technical plan until approved.
