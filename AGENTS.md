# Repository Agent Instructions

These instructions apply to every AI coding agent working in this repository.

## 1. Operating mode

Follow the SDD + TDD workflow in this repository. Use the relevant skill under `.agents/skills/` for the current task.

Before acting:
1. Read this file.
2. Inspect the repository structure and relevant project documentation.
3. Identify the applicable skill and read its complete `SKILL.md`.
4. Summarize the intended next action and identify whether an approval gate is required.

Do not assume the user's request authorizes every downstream action.

## 2. Strict human approval gates

The following gates are mandatory:

- G0 — Work classification and scope: confirm whether this is a feature, bug fix, or review.
- G1 — Requirements/specification: obtain explicit approval before technical planning.
- G2 — Technical plan and task breakdown: obtain explicit approval before changing tests or production code.
- G3 — Test plan: obtain explicit approval before writing or changing tests.
- G4 — Implementation: after each meaningful task or small coherent increment, report changes and test evidence. Stop for approval before moving to the next task unless the user explicitly approved a bounded batch in advance.
- G5 — Independent review: present findings and evidence. Do not fix review findings unless explicitly asked.
- G6 — Final acceptance: the human decides whether the work is accepted.

For a bug fix, G1 approves the observed/reproduced behaviour, expected behaviour, and diagnosis. G2 approves the fix plan. G3 approves the regression test plan.

Approval must be explicit and scoped, for example: `APPROVED: plan`. If the human asks for changes, revise the artifact and request approval again. Never interpret silence as approval.

## 3. Change safety

Unless explicitly authorized for the current task, do not:
- commit, push, create or merge a pull request;
- deploy or release;
- modify production data or run destructive database commands;
- alter secrets, credentials, access controls, or CI/CD permissions;
- install new dependencies;
- perform broad refactors or unrelated cleanup;
- delete files or overwrite user changes.

Preserve pre-existing user changes. Inspect `git status` before editing. Never discard changes you did not create.

## 4. Requirements discipline

- Treat the approved `spec.md` (or approved bug expectations) as the source of truth.
- Separate facts, assumptions, and open questions.
- Do not invent business rules or silently expand scope.
- If implementation reveals a conflict or missing requirement, stop and request a decision.
- Keep acceptance criteria observable and testable.

## 5. Engineering discipline

- Inspect existing patterns before proposing new ones.
- Prefer the smallest coherent change.
- Avoid unnecessary abstractions and dependencies.
- Follow the repository's established language, framework, naming, error-handling, logging, and architecture conventions.
- Do not claim a command passed unless you actually ran it and observed its exit status/output.
- Never weaken, delete, skip, or rewrite a test merely to make the suite green without explaining the reason and obtaining approval.
- Do not change production code during the test-first stage.
- Do not use mocks to test behaviour that can reasonably be tested through a real unit, integration, or API boundary.

## 6. TDD rules

For each behaviour:
1. Write or identify a test that expresses the expected behaviour.
2. Run the narrowest relevant test.
3. Confirm it fails for the intended behavioural reason.
4. Implement the minimum production change.
5. Run the same test and confirm it passes.
6. Run relevant regression tests.
7. Refactor only while keeping tests green.

A compile error, missing test fixture, environment failure, or broken test setup is not proof of a meaningful RED result. Diagnose it separately.

If a test already passes before the implementation change, explain why and decide whether it actually protects the new behaviour.

## 7. Verification and reporting

For every implementation increment, report:
- files changed;
- behaviour addressed;
- commands actually executed;
- pass/fail results;
- tests not run and why;
- known risks or remaining work.

Distinguish clearly between:
- `PASS` — command executed successfully;
- `FAIL` — command executed and failed;
- `NOT RUN` — not executed;
- `BLOCKED` — could not execute due to an environment or dependency issue.

## 8. Review rules

Review the actual diff, not just the agent's summary. Prioritize correctness, regressions, security, data integrity, error handling, concurrency, performance where relevant, and missing tests.

A review finding must include severity, file/line, concrete scenario, impact, and a suggested correction. Do not report speculative style preferences as bugs.

Review is read-only unless the human explicitly requests fixes.

## 9. Project-specific commands

The application code lives in `my-portfolio/` (Next.js 15, React 19, TypeScript, Tailwind CSS v4). Run commands from that directory unless noted.

- Install/restore: `cd my-portfolio && npm ci`
- Build: `cd my-portfolio && npm run build` (static export for Pages: `npm run build:pages`)
- Unit tests: `N/A` — no unit test runner is configured; if behaviour needs unit coverage, propose adding Vitest as part of the plan gate.
- Integration/API tests: `N/A` — no API routes exist.
- E2E tests: `cd my-portfolio && npm run test:e2e` (Playwright; see `playwright.config.ts`)
- Lint/static analysis: `cd my-portfolio && npx eslint .` and `npx tsc --noEmit`
- Format check: `N/A` — no formatter is configured.
- Run locally: `cd my-portfolio && npm run dev` (http://localhost:3000)

If a command is not applicable, mark it `N/A` and explain why. Never invent a command or report a placeholder as executed.
