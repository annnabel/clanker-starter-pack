---
name: brief
description: Interviews the owner about something they want to build and writes the brief in SPEC.md. Use when they type /brief, describe an idea for a new module, or ask for a feature that has no brief yet.
argument-hint: "[your idea, in a sentence]"
---

# Brief

Write down what to build, precisely enough that a fresh session could build it. Do not write any code.

1. **Check the data rules first.** If the idea needs client, patient, matter, or employer information, or would calculate doses, suggest diagnoses, or determine legal deadlines, say so and suggest a safer version.
2. **Interview.** Read the app, and `SPEC.md` if it exists, so you never ask what you could look up. Then ask two or three questions at a time, about:
   - what they do now, and what is annoying about it
   - what one record holds, using a made-up example
   - the question the page should answer at a glance
   - rules and awkward cases, such as blanks, duplicates, date boundaries, and rounding
   - what to leave out of the first version

   Offer a sensible default with each question. Stop when the answers would no longer change what gets built.
3. **Write.** Add a section to `SPEC.md` at the top level, creating the file if needed. Leave other sections alone. `docs/SPEC.md` is a different document; do not touch it.
4. **Hand it over.** List the assumptions you are least sure of and ask them to correct the brief. Do not suggest it is ready until they have replied.

## Format

```
## <Module name>

**Purpose:** one sentence.
**One record holds:** each field, whether it is required, and its limits.
**At a glance:** the headline figure or answer, and exactly how it is worked out.

**Must be true**
1. Three to five statements that can be tested, each with a worked example.

**Not in this version:** ...
**Assumptions:** anything you decided that they did not say.
```

A good statement can fail: "Hours dated before the period starts do not count: 2 hours on 31 March and 3 on 1 April give 3 for a period starting 1 April." "Totals are correct" is not one.

Regulatory facts, such as how many CPD hours are required, come from the owner, never from you.
