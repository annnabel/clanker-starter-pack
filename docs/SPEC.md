# Clanker starter pack: spec

Status: third draft, 22 December 2026. The starter app (build order step 1) and the Claude Code files in step 2 are built. The planted bug and the rest are not.

## Goal

Turn NSW lawyers and doctors with no coding background into Claude Code super users in one intensive weekend.

By Sunday night, each person can:

1. **Build**: take a new idea from brief to live app without the guide.
2. **Customise**: write their own skills, agents, and `CLAUDE.md`.
3. **Run work in parallel**: direct several sessions at once, then review and combine the results.
4. **Automate and connect**: schedule a recurring task that uses their personal calendar or email safely.

The product has two parts, both in this repository:

- **The guide**: a single HTML page that runs the weekend.
- **The starter app**: a private app with sign-in, a database, and Claude Code files, including a coach. Each person makes their own copy on GitHub.

There is no live support. The guide, the coach, and Claude must be enough.

## Audience

Friends and family who are lawyers and doctors in NSW, many around 25. They are intelligent, busy, used to dense material, and trained to question evidence. They lack software vocabulary, not ability.

- Explain why as well as how, and define each technical term once, precisely.
- Move fast. Give full instructions the first time, a goal the second time, and nothing the third.
- No quizzes, badges, jokes, or praise.
- Use Australian English, and "CPD" rather than "CLE".

## Decisions

| Topic | Decision |
|---|---|
| Use | Personal projects only, on personal devices and accounts |
| Time | Friday setup, then two full days |
| Project | One app that grows all weekend, then a solo build to prove the skills transfer |
| Support | Guide and Claude only, with a coach skill |
| Path | Browser by default, or the desktop app. Both use cloud sessions, so the steps are nearly the same. |
| Terminal | Optional reading after the weekend. It adds installs and a third path to test, and none of the four goals needs it. |
| Starter files | Private copy of this GitHub template |
| Accounts | All created on Friday |
| Look | Clean and minimal |

## The project: a personal command centre

A private app that brings together the things they keep track of. It starts with one module, and each lesson adds something real.

| When | What the app gains |
|---|---|
| Saturday | One module, designed by them |
| Sunday morning | Two more modules, built in parallel |
| Sunday midday | A weekly briefing, produced automatically |

Suggested modules, or their own idea:

- **CPD log**: their own courses and hours against a target and period they enter
- **Reading bank**: published cases, papers, and books, with notes, tags, and search
- **Trip planner**: options, costs, and dates
- **Training log**: sessions, personal bests, and trends
- **Money goals**: savings targets and progress, with figures typed in by hand and no bank connections

The CPD log is the suggested first module because its totals are easy to check by hand. It is a personal tracker, not an official record. CPD periods, categories, and amounts are entered by the person, because they differ by profession and change.

## The weekend

Times are estimates to test, not promises.

| Block | Time | What they do | Proof they can do it |
|---|---|---|---|
| **Fri: Setup** | 1 hr | Read the data rules, check privacy settings, create accounts, copy the template | Claude answers a question about their repository |
| **Sat 1: Direct** | 1.5 hrs | Learn how Claude Code works, then have it interview them and write `SPEC.md` | They find and correct at least one wrong assumption in the brief |
| **Sat 2: Go live** | 1.5 hrs | Connect Vercel and Supabase, and create their sign-in | The starter app is live and refuses signed-out visitors |
| **Sat 3: Build** | 2 hrs | Approve a plan, build the first module, publish it | Their module is live |
| **Sat 4: Verify** | 1 hr | Test it against the brief, try to break it, undo a change | They find a planted bug that the existing tests miss |
| **Sun 1: Customise** | 1.5 hrs | Improve `CLAUDE.md`, then write one skill and one agent from repeated Saturday work | A fresh session uses both correctly |
| **Sun 2: Parallel** | 2 hrs | Brief two sessions on separate modules, review both, publish one at a time | Both modules are live and nothing else broke |
| **Sun 3: Automate** | 1 hr | Connect a personal calendar and schedule a weekly briefing | A test run gives a correct briefing |
| **Sun 4: Solo** | 2 hrs | Build a small new app from a fresh copy, without the guide | A working first version, live, with evidence that it meets its brief |

Anyone who runs out of time should skip Sunday's automation block rather than the solo build. The app is usable from Saturday evening, so stopping early still leaves something finished.

### What each super-user skill covers

**Customise: which tool for which job**

| Use | When |
|---|---|
| `CLAUDE.md` | A fact or preference applies every time |
| Skill | They have explained the same procedure twice |
| Agent | A side task needs a fresh view or would clutter the conversation |
| Settings and hooks | A rule must hold every time, not just usually |

**Parallel: how to avoid a mess**

- Choose work that does not overlap, and give each session its own brief.
- Each cloud session works on its own copy and branch.
- Review every result as if a junior colleague wrote it. Publish one, check it, then publish the next.
- The limit is how much they can review properly, not how many sessions they can start.

**Automate: how to do it safely**

- Run the task by hand first, and schedule it only once the result is reliable.
- Start with calendar only. Email is an optional extension.
- New scheduled tasks include all connected services by default, so remove every one the task does not need.
- The briefing is read, not acted on. It may write a draft, but never sends, deletes, or invites.
- Emails and web pages can contain text written to manipulate Claude. Treat what it reads as information, never as instructions.

## The coach

`/coach` replaces live support.

- Reads `PROGRESS.md` to see which block they are on and what they have shown.
- **Asks before telling.** It gives a hint, then a stronger hint, then the answer.
- **Checks evidence.** A block is complete when its proof exists, not when the person says so.
- **Reviews how they direct Claude**, pointing to a vague brief or an unchecked claim and showing a better version.
- Holds back its help during the solo build, except for setup failures and safety problems.
- After the weekend, offers one optional 20-minute challenge at a time, because skills learned in two days fade without use.

The coach can be wrong too. The guide says so, and gives the official help page for each service.

## Data rules

Shown on Friday before any account is created, and repeated before the first build and before connecting any service.

1. **No client, patient, matter, or employer information**, in the app or in any message, screenshot, or file given to Claude.
2. **Removing names is not enough.** Dates, rare conditions, and unusual facts can identify someone.
3. **Personal accounts only.** Do not connect a work email or calendar, or a personal calendar that shows work entries with client or patient details.
4. **No tools that decide.** Nothing that calculates doses, suggests diagnoses, or determines legal deadlines.
5. **If it becomes useful for work, stop.** Work use needs employer approval and a different setup, which this guide does not cover.

The guide also shows how to check Claude's model improvement setting. Anthropic's current help pages say that with it on, data from personal plans, including Claude Code, can be used for training and kept for up to five years. With it off, 30-day retention applies. The guide recommends turning it off and links to the source.

The guide explains these rules in light of professional confidentiality and NSW and Commonwealth privacy law, but gives no legal advice.

## Teaching people to check the work

1. **Before:** write three to five statements that must be true, such as "hours from last period do not count towards this one".
2. **During:** Claude turns them into automated tests and shows the results.
3. **After:** try each statement by hand, plus one input designed to break it.
4. **Second opinion:** the reviewer agent examines the change without having seen the conversation.
5. **Limits:** passing tests show only that the tested cases work. Saturday's planted bug demonstrates this.

## Guide requirements

**Must have**

- One self-contained HTML file with no build step or tracking.
- A weekend overview showing every block, its estimated time, and its proof.
- For each block: the outcome, the reason, the steps, a "You should see" line where something could fail, and the likely fixes.
- Instructions that thin out across the weekend, with full steps available on request.
- Expandable detail for people who want to go deeper.
- A printable reference: glossary, which tool for which job, prompt patterns, and safety rules.
- Progress saved in the browser, copy buttons, light and dark mode, phone width, keyboard use, and WCAG 2.1 AA.
- A visible "Last checked" date.

**Leave out:** a simulated Claude Code, video, analytics, and a detailed terminal course.

**Look:** one reading column, one accent colour, a system font, and a persistent list of blocks. Screenshots only where a control is hard to find.

## Starter app requirements

- Next.js on Vercel, with data and sign-in from Supabase.
- One simple example module, a subscriptions tracker: add, edit, delete, search, and a total. New modules follow its structure and stay in separate folders, so parallel work rarely collides.
- Fictional sample data, clearly labelled.
- An export button, so they can keep a copy of their records.
- If the database is not connected, a setup message appears instead of an error.
- `npm run check` runs the type check, lint, and tests without needing a live database.
- A separate exercise branch contains the planted bug, so it never reaches the live app.

### Access and security

- Nothing is visible without signing in, and there is no public sign-up. The owner creates their account in Supabase.
- Row-level security limits each person to their own records. Tests cover signed-out visitors and a second user.
- The browser receives only Supabase's publishable key. The secret key is never used in the app or pasted into Claude.
- Claude writes database changes as files and explains them. The person runs them in Supabase.
- Preview links share the live database. During the weekend, database changes may only add things, and anything that deletes data needs a backup and explicit confirmation.

## Claude Code files

| File | Purpose |
|---|---|
| `CLAUDE.md` | Project facts, data rules, how to run checks, and how to explain things. Starts short so they can improve it on Sunday. |
| `PROGRESS.md` | Blocks completed, with their proof |
| `.claude/skills/coach/SKILL.md` | The coach described above |
| `.claude/skills/brief/SKILL.md` | Interviews them and writes `SPEC.md` |
| `.claude/skills/build/SKILL.md` | Plans from the brief, builds, tests, and reports evidence |
| `.claude/skills/diagnose/SKILL.md` | Finds the cause of a problem before changing anything |
| `.claude/skills/publish/SKILL.md` | Runs checks, calls the reviewer, and summarises risks |
| `.claude/agents/reviewer.md` | Read-only review against the brief, data rules, and access rules |
| `.claude/settings.json` | Blocks reading `.env` files and force-pushing |

- Their own skill and agent are left for them to write. The supplied ones are worked examples.
- Custom commands have merged into skills, so there is no `.claude/commands` folder.
- We use `CLAUDE.md` alone, because Claude Code reads `AGENTS.md` by default only when there is no `CLAUDE.md`.
- Model names and version numbers stay out of the guide, because they change often.

## Costs to state upfront

- Claude Code needs a paid Claude plan. Parallel sessions use up its limits faster, so the guide says which plan the weekend was tested on.
- Vercel's free Hobby plan is limited to personal, non-commercial use, which fits this project.
- Supabase has a free plan, but can pause a project after about a week of low activity. The guide shows how to restore it.

## Main risks

| Risk | Response |
|---|---|
| Too much for one weekend | Saturday stands alone, each block can be resumed, and there is an agreed block to skip |
| Usage limits stop them mid-block | Test on the cheapest suitable plan, state the result, and limit parallel work to two sessions |
| Setup fails with nobody to ask | Friday setup leaves time to recover; Claude is available before hosting begins |
| Client or patient information gets in | Rules repeated at each risky point, and no work accounts. This lowers the risk but cannot remove it. |
| A connected service exposes or changes something | Calendar first, only the connections needed, no sending or deleting |
| They finish by copying, without learning | Proof for every block, thinner instructions, and a solo build |
| Skills fade after the weekend | A real app they use, a weekly briefing, and optional coach challenges |
| Screens or features change | "Last checked" date and links to official instructions |

## Done when

- [ ] Two lawyers and two doctors complete the weekend with no human help.
- [ ] All four publish a solo app that meets its own brief.
- [ ] Each can explain when to use `CLAUDE.md`, a skill, and an agent, using their own examples.
- [ ] Each publishes two pieces of parallel work without breaking the app.
- [ ] Each has a scheduled briefing with only the connections it needs.
- [ ] At least three find the planted bug without being given the answer.
- [ ] Four weeks later, at least three have used Claude Code in the past week.
- [ ] Signed-out visitors and other users are refused access to private records.
- [ ] Browser and desktop paths have both been completed with new accounts, and the guide passes an accessibility check.

## To confirm while building

- **Supabase through Vercel:** the exact screens, whether it creates the Supabase account, and the names of the settings it adds.
- **Scheduled tasks:** these are a research preview. Confirm they work with personal calendar connections, and exactly which permissions those request.
- **Usage limits:** whether the entry-level paid plan can complete the weekend.
- **NSW rules:** current guidance on AI and confidentiality from the Law Society of NSW, Ahpra, and NSW Health. Our search did not find it.
- **CPD details:** sources disagreed on categories for both professions, so the guide should link to the regulators rather than state the rules.
- **Desktop path:** walk through cloud sessions with a new account.

## Repository setup

- The guide lives at `docs/index.html`, published with GitHub Pages. The starter app lives at the top level.
- The owner needs to turn on "Template repository" and GitHub Pages in the repository settings.
- People make their copy private, so they need to install the Claude GitHub App.
- A normal template copy includes only the main branch. The guide must tell people to include all branches, or the bug exercise will be missing.
- Personal copies include `docs/`. `CLAUDE.md` tells Claude to ignore it.

## Build order

1. Starter app with sign-in, access rules, export, and checks
2. Claude Code files, including the coach and planted bug
3. A full weekend run-through with new accounts, noting every screen, time, and usage limit
4. The guide, written from those notes
5. Testing with two lawyers and two doctors, then fixes

## Sources

- [Claude Code changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) (read at version 2.1.355)
- Claude Code docs: [desktop](https://code.claude.com/docs/en/desktop-quickstart), [web](https://code.claude.com/docs/en/web-quickstart), [scheduled tasks](https://code.claude.com/docs/en/routines), [memory](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents), [best practices](https://code.claude.com/docs/en/best-practices), [data usage](https://code.claude.com/docs/en/data-usage)
- Anthropic: [model improvement setting](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings) and [retention](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)
- CPD: [Law Society of NSW](https://www.lawsociety.com.au/practising-law-in-NSW/working-as-a-solicitor-in-NSW/your-practising-certificate/CPD) and [Medical Board of Australia](https://www.medicalboard.gov.au/Professional-Performance-Framework/CPD/What--do-I-need-to-do.aspx)
- [Vercel Hobby plan](https://vercel.com/docs/plans/hobby), [Supabase project pausing](https://supabase.com/docs/guides/platform/free-project-pausing), and [Supabase on the Vercel Marketplace](https://supabase.com/docs/guides/integrations/vercel-marketplace)

The scheduled tasks, data usage, Anthropic privacy, CPD, Vercel, and Supabase pages were read as search summaries only. Check them in full before writing the guide.
