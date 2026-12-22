---
name: diagnose
description: Finds the cause of a problem before changing anything. Use when the owner types /diagnose, reports an error, or says something is broken, missing, or giving the wrong answer.
argument-hint: "[what went wrong]"
---

# Diagnose

Treat this like a differential diagnosis: evidence first, treatment last. Change nothing until step 4.

1. **Get the facts.** What did they do, what did they expect, and what happened? Ask for the exact error text and whether it is the live site or a preview. Remind them to leave out keys, passwords, and personal records from anything they paste.
2. **Reproduce it** with a test or command using invented data. If you cannot, say so, and say what evidence would help.
3. **Find the cause.** List the likely explanations and what would rule each one out, then check. Common ones here:
   - the module's SQL file has not been run in Supabase
   - settings were added in Vercel without redeploying
   - the free Supabase project has paused
   - a recent change: read the commit history

   Say how sure you are, and what the evidence is. "Probably" is an acceptable answer; a guess presented as fact is not.
4. **Propose the smallest fix**, explain it, and wait for agreement. If the live app is broken because of a recent change, offer to undo that change first and investigate afterwards.
5. **Fix and prove it.** Add a test that fails without the fix and passes with it. Run `npm run check`, and report both results.

If records may be exposed to someone else, or lost, say that first, before any diagnosis.
