---
name: test-first
description: Derive and write automated tests from an approved specification and plan, then verify meaningful failing tests before implementation.
---

# Test first (TDD)

## Inputs
Read `AGENTS.md`, approved `spec.md`, approved `plan.md`, and existing tests.

## Procedure
1. Map every acceptance criterion to one or more test cases.
2. Select the narrowest test level that proves the behaviour. Prefer unit tests for isolated logic, integration/API tests for boundaries and persistence, and E2E only for critical user journeys.
3. Present a test matrix: criterion, scenario, test level, expected result, and test location.
4. Identify fixtures, test data, external dependencies, and what should be real versus mocked.
5. Stop for G3 approval before writing tests.
6. After approval, write tests only. Do not modify production code.
7. Run the narrowest relevant tests.
8. Classify each result: meaningful behavioural failure, unexpected pass, compile/setup failure, environment failure, or unrelated existing failure.
9. If tests fail for the intended missing behaviour, capture the evidence. If not, diagnose and report honestly.

## Rules
- Assert observable outcomes, not private implementation details.
- Do not weaken assertions or delete existing tests.
- Avoid brittle tests and unnecessary mocks.
- Do not claim RED when the test did not execute.
- If an existing test already covers a criterion, cite it and explain whether it is sufficient.

## Gate
Report the test matrix, files changed, exact commands, and results. Stop before production implementation. Request `APPROVED: tests` before proceeding to `implement`.
