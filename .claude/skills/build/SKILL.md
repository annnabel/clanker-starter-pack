---
name: build
description: Plans, builds, and tests a module or change from the brief in SPEC.md, then reports the evidence. Use when the owner types /build or asks to build something that has a brief.
argument-hint: "[module name]"
---

# Build

1. **Read** the module's section in `SPEC.md` and the whole `subscriptions` module. If there is no brief, run the brief skill first. For a small fix, a sentence agreed in the conversation is enough.
2. **Plan, then stop.** In plain English, give:
   - what they will be able to do
   - the table and its columns, and what the SQL does
   - how each "must be true" statement will be tested
   - anything in the brief that is unclear, or that you would do differently

   Wait for approval before changing any file.
3. **Build** by following "How the app is organised" in `CLAUDE.md`. Write the tests for the "must be true" statements first and watch them fail, so you know they test something. Keep to the module's own folders, plus its line in `src/modules/index.ts` and its access tests in `tests/database.test.ts`.
4. **Check.** Run `npm run check` and `npm run build`. If something fails, find the cause. Never loosen a test to get past it.
5. **Report**, and stop:

| Must be true | Test | Result |
|---|---|---|

   Then say what you did not check. You cannot reach the live database, so nothing has been tried there yet. Finish with two or three things to try by hand, including one meant to break it.

If the plan turns out to be wrong part-way through, stop and say so rather than quietly building something else.

Publishing is a separate step: suggest `/publish`.
