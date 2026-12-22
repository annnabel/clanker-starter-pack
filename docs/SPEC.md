# Clanker starter pack: spec

Status: draft for review, 22 December 2026

## Goal

Take someone with no technical knowledge from "what is Claude Code?" to a live app that they made, can share with friends, and can keep changing.

The product has two parts, both in this repository:

1. **The guide**: a single HTML page that walks them through it, one step per screen.
2. **The starter app**: a small working app with Claude Code's instruction files already set up. Each person makes their own copy on GitHub.

## Audience

Friends and family, mainly men around 25. They are comfortable with apps and websites, but have never used GitHub, a terminal, or a database.

The tone is a mate explaining it: direct, short, and never talking down. The age group shapes the app ideas, not the language, so anyone else can still follow along.

## Decisions

| Topic | Decision |
|---|---|
| Starting point | A short quiz recommends the browser, desktop app, or terminal |
| Finish line | Their own app is live on Vercel, saves data in Supabase, and has been changed by them through Claude Code |
| Format | Step-by-step wizard with saved progress |
| First app | Pick one of three ideas |
| Starter files | Copied from this repository as a GitHub template |
| Accounts | All created at the start |
| Look | Clean and minimal |

## The journey

| # | Screen | What they do | How they know it worked |
|---|---|---|---|
| 1 | Welcome | See what they will make, what it costs, and which accounts they need | n/a |
| 2 | Quiz | Answer three questions and get one recommended path | A path is selected, and can be changed |
| 3 | Accounts | Sign up for Claude, GitHub, and Vercel (using GitHub to sign in) | Three boxes ticked |
| 4 | Copy the starter | Press "Use this template" on GitHub | They see a repository under their own name |
| 5 | Put it online | Import that repository into Vercel | The starter app opens at their own web address |
| 6 | Add the database | Add Supabase from inside Vercel, paste one ready-made block into Supabase, and redeploy | They add an entry, refresh, and it is still there |
| 7 | Meet Claude Code | Open it using their chosen path and select their repository | Claude answers "What does this app do?" |
| 8 | Pick an idea | Choose one of three cards and copy its prompt | Claude shows a plan before changing anything |
| 9 | Check and publish | Open the preview link, ask for one change, then merge | The new version is at their web address |
| 10 | Keep going | Share the link, and learn five habits and three things to try next | n/a |

The unmodified app goes live at step 5, before they use Claude Code. This gives them an early win despite the sign-ups, and proves the setup works before anything changes.

### Quiz

1. What are you using right now? (Mac, Windows, phone, something else)
2. Are you happy to install an app? (Yes, rather not)
3. Have you ever typed commands into a terminal? (Yes, no, what's that?)

| Answers | Recommendation |
|---|---|
| Rather not install, or something else | Browser |
| Mac or Windows, and happy to install | Desktop app |
| Yes to the terminal question | Desktop app, with the terminal offered as an alternative |
| Phone | Browser, with a suggestion to switch to a computer for setup |

The browser and desktop paths both use Claude Code's **cloud sessions**. The person picks their GitHub repository from a list, so they never have to clone it or install Git or Node. Only the terminal path works with files on their computer, and it includes those extra installs.

### The three ideas

All three use the same starter app and the same database table. Only the wording, layout, and rules change, so the setup steps never vary.

| Idea | What it does | An entry is |
|---|---|---|
| **Prediction league** | Mates call match scores, and a table shows who is winning | Name, prediction, points |
| **Gym leaderboard** | Log lifts and see who holds each record | Name, lift, weight |
| **Trip board** | Suggest places for the next trip and rank them | Name, place, score out of 10 |

Each card has a picture of the result and a prompt to copy. The prompt states the goal, what must keep working, and how Claude should check its work.

## Guide requirements

**Must have**

- One self-contained HTML file: no build step, no tracking, and no account.
- One main action per screen, with a progress bar and Back button.
- Progress and quiz answers saved in the browser, with a "Start again" option.
- A "You should see" line on every action screen, so people can check themselves.
- An "I'm stuck" panel on every action screen, covering its most likely problems and ending with a message they can paste to Claude.
- Copy buttons for every prompt and code block, with visible confirmation.
- Links to outside sites open in a new tab.
- Technical words explained in one plain sentence the first time they appear.
- Works on a phone and by keyboard, meets WCAG 2.1 AA, and supports light and dark mode.
- A visible "Last checked" date, because the sites it describes change.

**Not in this version**

- A simulated Claude Code to practise in
- Video, translations, or analytics
- User logins in the starter app
- Custom domains and payments

**Look:** one column, one accent colour, a system font, generous spacing, and very short text. Screenshots appear only where a button is hard to find.

## Starter app requirements

- Next.js, hosted on Vercel, with data in Supabase.
- One page with a form, a list, and a ranking.
- One table, `entries`: `id`, `name`, `title`, `score`, `created_at`.
- If the database is not connected, a friendly setup message appears instead of an error.
- `npm run check` runs the type check, lint, and tests without needing a live database.

### Safety

- There are no logins, so **anyone with the link can read and add entries**. The guide says this plainly and tells people not to store anything private.
- Supabase row-level security allows reading and adding only. Visitors cannot edit or delete. The owner removes entries in the Supabase dashboard.
- The database limits text length and score range.
- The browser only ever receives Supabase's publishable key. The secret key is never used in the app or pasted into Claude.

## Claude Code files

| File | Purpose |
|---|---|
| `CLAUDE.md` | Short project facts: the owner is a beginner, use plain English, how to run checks, and what never to touch. Well under 200 lines. |
| `.claude/skills/build-idea/SKILL.md` | Asks up to three questions, plans, builds the chosen idea, and checks it |
| `.claude/skills/fix-it/SKILL.md` | Takes "it's broken" or a pasted error, finds the cause, fixes it, and explains it simply |
| `.claude/skills/ship-it/SKILL.md` | Runs checks, gets a review, summarises the change, and explains how to publish |
| `.claude/agents/reviewer.md` | A read-only second opinion that looks for bugs, exposed keys, and confusing screens |
| `.claude/settings.json` | Blocks reading `.env` files and force-pushing |

Current Claude Code behaviour behind these choices:

- Custom commands have merged into skills, so there is no `.claude/commands` folder.
- Claude Code can now read `AGENTS.md`, but by default only when there is no `CLAUDE.md`. We use `CLAUDE.md` alone to avoid two sources of truth.
- Rules that must always hold go in `settings.json`, because instructions in `CLAUDE.md` guide Claude but do not enforce anything.
- Model names and version numbers stay out of the guide, because they change often.

### Habits the guide teaches

1. **Say what you want and how you'll know it works.** Include a screenshot if something looks wrong.
2. **Ask for a plan first** when the change is big. The guide uses Plan mode for the first build.
3. **Have Claude check its work**, then look at the preview yourself.
4. **Start fresh for each new task**, or if two corrections in a row have not helped.
5. **Publish small changes**, so it is easy to go back.

## Costs to state upfront

- Claude Code needs a paid Claude plan. The guide links to the pricing page instead of quoting a price.
- Vercel and Supabase both have free plans that should cover this project.
- Supabase can pause a free project after about a week of low activity. The guide shows how to wake it up.

## Done when

- [ ] Three people from the audience finish without live help, on at least one Mac and one Windows computer.
- [ ] Each of them can make a second change without the guide.
- [ ] The browser, desktop, and terminal paths have each been completed with brand-new accounts.
- [ ] All three idea prompts produce a working app that passes `npm run check`.
- [ ] An attempt to edit or delete an entry with the publishable key is refused.
- [ ] The guide passes an accessibility check and works at phone width.

## To confirm while building

- **Supabase through Vercel:** the exact screens, whether it creates the Supabase account, and the names of the settings it adds. Supabase's setup page could not be opened while writing this.
- **Preview links:** the database settings must also apply to Vercel previews, or step 9 will fail. Previews will share the live database, so test entries will appear in the real app.
- **Cloud sessions on the desktop path:** walk through this with a new account before writing the steps.

## Repository setup

- The guide lives at `docs/index.html` and is published with GitHub Pages. The starter app lives at the top level.
- The owner needs to turn on "Template repository" and GitHub Pages in the repository settings. The repository is already public.
- Personal copies will include `docs/`. `CLAUDE.md` tells Claude to ignore it.

## Build order

1. Starter app, database block, and checks
2. Claude Code files, tested with all three ideas
3. A full run-through with new accounts, noting every screen
4. The guide, written from those notes
5. Testing with three people, then fixes

## Sources

- [Claude Code changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) (read at version 2.1.355)
- Claude Code docs: [desktop](https://code.claude.com/docs/en/desktop-quickstart), [web](https://code.claude.com/docs/en/web-quickstart), [memory](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents), [permissions](https://code.claude.com/docs/en/permissions), [best practices](https://code.claude.com/docs/en/best-practices)
- [Supabase project pausing](https://supabase.com/docs/guides/platform/free-project-pausing) and [Supabase on the Vercel Marketplace](https://supabase.com/docs/guides/integrations/vercel-marketplace) (search summaries only)
