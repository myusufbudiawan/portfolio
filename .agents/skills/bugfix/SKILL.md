---
name: bugfix
description: Triage and fix a reported software defect using reproduction, expected-versus-actual behaviour, regression tests, and controlled implementation.
---

# Bug-fix workflow

## Goal
Fix the reported defect without masking symptoms or introducing unrelated changes.

## Procedure
1. Read `AGENTS.md`; inspect `git status` and relevant code.
2. Capture the report: environment/version, steps to reproduce, actual result, expected result, frequency, and impact. Ask for missing information that materially affects diagnosis.
3. Reproduce the issue where possible. Record the exact command or steps and observed result.
4. Trace the cause. Separate confirmed cause from hypotheses.
5. Prepare `bug-report.md` and `diagnosis.md` under `specs/<bug-slug>/`.
6. Define the expected behaviour and regression test cases.
7. Present diagnosis and proposed fix. Stop at G1 and request `APPROVED: diagnosis`.
8. Use `plan` to prepare the minimal fix plan. Stop at G2 for approval.
9. Use `test-first` to write the regression test. Stop at G3 for test approval; then verify it fails for the intended reason.
10. Use `implement` for the smallest fix, following red-green-refactor.
11. Run focused and relevant regression tests.
12. Request independent `review`.

## Rules
- Do not change behaviour merely to make the reproduction disappear.
- Do not assume a workaround is a root-cause fix.
- Do not change unrelated code.
- If the bug cannot be reproduced, report what was tried and propose the next diagnostic step. Do not invent a reproduction.
- If the expected behaviour is disputed or unclear, ask the human to decide.

## Final report
Include reproduction status, root cause confidence, fix summary, regression test, exact verification commands/results, and remaining uncertainty.
