---
trigger: always_on
---

# Repository workflow guardrail

Read and follow the root `AGENTS.md` before making changes.

Use the shared Agent Skills in `.agents/skills/` for the current task:
- feature: `clarify` → `specify` → `plan` → `test-first` → `implement` → `review`
- bug fix: `bugfix` → regression test first → `implement` → `review`
- review-only: `review`

Human approval is mandatory at each gate defined in `AGENTS.md`. Stop and wait; do not infer approval.

Do not commit, push, merge, deploy, change secrets, run destructive operations, install dependencies, or overwrite existing user changes without explicit task-specific permission.

Do not claim tests passed unless you actually ran them. Review is read-only unless asked to fix findings.
