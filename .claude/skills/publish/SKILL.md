---
name: publish
description: Checks a finished change, gets an independent review, and opens a pull request for the owner to merge. Use when the owner types /publish or asks to publish, ship, or put a change live.
---

# Publish

Merging into `main` changes the live app. The owner makes that decision; you prepare it.

1. **See what is changing.** Fetch `main`, then look at the commits and any uncommitted files. Bring in the latest `main` if it has moved on. If the change holds unrelated work, suggest splitting it. Stop if this is the `exercise/find-the-bug` branch, which must never be merged.
2. **Run** `npm run check` and `npm run build`. Stop if either fails.
3. **Commit** the work to a branch, not `main`.
4. **Get a review.** Save the full difference, then ask the `reviewer` agent to review it:

   ```
   git diff origin/main...HEAD > "$(git rev-parse --git-path review.diff)"
   ```

   Give it that file's path and the name of the section in `SPEC.md`. Do not tell it what you think of the work. Fix serious findings, then repeat from step 2. If you disagree with a finding, show it to the owner with your reason.
5. **Summarise** in this order:
   - what will change for them
   - what the reviewer found, and what you did about it
   - risks, and what has not been checked
   - how to undo it
6. **Ask whether to go ahead.** If they agree, push the branch and open a pull request, which is a proposal to add this change to `main`.
7. **Give them the remaining steps, in this order:**
   1. If there is a new SQL file, paste all of it into the Supabase SQL editor and press Run. Do this before merging, or the new page will have no table. Explain what it does first.
   2. Try the preview link. It uses the live database, so records added there are real.
   3. Merge the pull request.
   4. Open the live app and check two named things: one new, and one that already worked.

Never merge it yourself. The change is not live until they tell you step 4 worked.
