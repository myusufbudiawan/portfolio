---
name: clarify
description: Clarify a proposed feature or change before writing a specification. Use when the user describes a new capability or unclear product behaviour.
---

# Clarify requirements

## Goal
Turn an initial idea into an agreed problem and scope. Do not design or code yet.

## Procedure
1. Read `AGENTS.md` and inspect only enough of the repository to understand relevant domain terminology and existing behaviour.
2. Classify the request and identify the intended user and problem.
3. Separate confirmed facts, assumptions, constraints, and unanswered questions.
4. Ask only questions whose answers could materially change scope, behaviour, data, permissions, or acceptance criteria. Ask in small batches.
5. Identify normal flow, invalid inputs, boundary conditions, permissions, failure states, and relevant existing behaviour.
6. Propose explicit in-scope and out-of-scope boundaries.
7. Summarize the agreed requirements in plain language.

## Output
- Problem statement
- Target user / actor
- Desired outcome
- Functional requirements
- Important non-functional constraints
- Edge cases and failure states
- Assumptions
- Open questions
- In scope / out of scope

## Gate
Stop at G0/G1. Ask the human to approve the requirements summary before invoking `specify`. Do not create code, tests, or technical design.
