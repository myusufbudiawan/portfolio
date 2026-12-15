---
name: review
description: Independently review a feature, bug fix, or proposed code diff for correctness, regressions, security, and missing tests. Read-only by default.
---

# Independent code review

## Goal
Find material defects in the actual change. Do not act as an approving rubber stamp.

## Inputs
Read `AGENTS.md`, the approved spec or bug report, plan, tests, and actual diff. Inspect `git status`. Do not rely solely on the implementer's summary.

## Review checklist
1. Correctness: does the diff satisfy each acceptance criterion?
2. Regression: could existing behaviour break?
3. Data integrity: are persistence, transactions, validation, and migrations safe?
4. Security and privacy: are authorization, input handling, secrets, and sensitive data handled appropriately?
5. Error handling: are failures surfaced and recovered from consistently?
6. Concurrency and performance: are there material race conditions, N+1 calls, unbounded work, or avoidable bottlenecks?
7. Tests: do tests cover important success, failure, and boundary cases? Are assertions meaningful?
8. Maintainability: does the change follow existing patterns without unnecessary complexity?
9. Scope: are there unrelated changes or hidden requirement changes?

## Findings format
For each finding include:
- Severity: Blocker / High / Medium / Low
- Location: file and line (if available)
- Scenario: concrete steps or conditions
- Impact: what can go wrong
- Recommendation: a specific correction

Only report actionable findings. Avoid speculative style preferences. Do not invent line numbers.

## Review outcome
- `CHANGES REQUIRED` — one or more material findings remain.
- `NO MATERIAL FINDINGS` — no material issue found in the inspected scope; this is not a guarantee of correctness.
- `INCOMPLETE` — review was blocked or important evidence is missing.

List files and diff inspected, tests independently run, tests not run, and residual risks.

## Gate
Review is read-only. Do not edit code or mark findings fixed unless the human explicitly requests remediation. Present findings and stop for G5/G6 human decision.
