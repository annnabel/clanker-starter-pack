# Clanker starter pack: spec

Status: second draft for review, 22 December 2026

## Goal

Take a lawyer or doctor who has never written code from no setup to a private, working tool they designed themselves. They should leave understanding how to direct Claude Code, how to check its work, and where it should not be trusted.

The product has two parts, both in this repository:

1. **The guide**: a single HTML page.
2. **The starter app**: a private app with sign-in, a database, and Claude Code's instruction files already set up. Each person makes their own copy on GitHub.

## Audience

Friends and family who are lawyers and doctors, many around 25 and early in their careers.

| They are | So the guide |
|---|---|
| Used to dense material and precise language | Explains why, not only where to click, and never cheers them on |
| Short of time and interrupted often | Works in separate sittings and states what each stage produces |
| Trained to question evidence | Treats checking Claude's work as the central skill |
| Bound by confidentiality | Settles what data is allowed before anything is built |
| New to software | Defines each technical term once, precisely, then uses it normally |
| Often on locked-down work computers | Defaults to the browser, on a personal computer and personal accounts |

They lack vocabulary, not ability. The guide should read like a good briefing note, not an app tutorial.

## Decisions

| Topic | Decision |
|---|---|
| Finish line | A private tool, designed by them, live on Vercel with Supabase, and changed at least twice through Claude Code |
| Format | Five-stage wizard with saved progress and optional deeper explanations |
| Choosing a path | One comparison table with a default, replacing the quiz |
| First project | Three professional starting points, or their own idea |
| Starter files | Copied from this repository as a GitHub template |
| Accounts | All created in stage 1 |
| Look | Clean and minimal |

## Data rules

These appear in stage 1, before any account is created, and again before the first build prompt.

1. **No client, patient, or matter information**, in the app or in any message to Claude. This includes screenshots, pasted emails, and files.
2. **Removing names is not enough.** Dates, rare conditions, and unusual facts can still identify someone. Use invented data.
3. **This is a personal project.** Using it for work needs approval from their firm, hospital, or regulator first.
4. **No tools that decide.** Nothing that calculates doses, suggests diagnoses, or determines legal deadlines. Errors there cause harm, and clinical tools may be regulated.

The guide links to Anthropic's current privacy terms and shows where to review the setting for model training. It does not claim that this setup meets HIPAA, GDPR, or professional secrecy duties.

## The journey

| Stage | What they do | What they have at the end | Concept explained |
|---|---|---|---|
| **1. Set up** | Read the data rules, choose a path, create accounts, copy the template | Their own repository | What an agent is, and how it differs from chat; repository |
| **2. Brief** | Open Claude Code, question it about the starter app, then have it interview them about their idea | A one-page `SPEC.md` they have read and corrected | Context, and why a precise brief matters |
| **3. Go live** | Import the repository into Vercel, add Supabase, create their own sign-in | The unmodified app, live and private | Hosting, database, access rules |
| **4. Build and check** | Start a fresh session, approve a plan, build, test it against the brief, publish | Their tool, live | Branch, preview, merge; permissions |
| **5. Work well** | Make a second change with less guidance, undo a change, and adjust `CLAUDE.md` | A repeatable way of working | Skills, agents, and when to use each |

They use Claude Code in stage 2, before any hosting work. If stage 3 goes wrong, they already know how to ask Claude for help.

### Choosing a path

| Path | Choose it if | Trade-off |
|---|---|---|
| **Browser (default)** | You want nothing installed, or your computer is locked down | Needs a connection; changes are seen through preview links |
| **Desktop app** | You prefer an app and expect to keep using it | One install |
| **Terminal** | You want the full version and are happy learning commands | Also needs Git and Node |

The browser and desktop paths use Claude Code's cloud sessions, where people select their GitHub repository from a list. The guide shows only the chosen path and lets them switch.

### Starting points

| Project | What it does | What it teaches |
|---|---|---|
| **CPD / CLE log** | Records courses, hours, and categories, and shows progress against a target they enter | Totals that can be checked by hand |
| **Knowledge bank** | Stores published cases, guidelines, or papers with their own notes, tags, and search | Structuring information and finding it again |
| **Rota and swaps** | Shares a rota with invited colleagues, tracks swaps, and shows how evenly shifts are split | Rules, shared access, and edge cases |

The CPD log is the suggested default: useful to both professions, low risk, and easy to verify. A rota contains colleagues' details, so the guide builds it with invented names and asks people to get agreement before using real ones.

For their own idea, Claude's interview covers the user, the problem, the data, what is out of scope, and how they will know it works. If the idea breaks a data rule, Claude says so and suggests a safer version.

## Teaching people to check the work

This is the part most guides skip, and the part this audience is best equipped for.

- **Before building:** write three to five statements that must be true, such as "hours from last year do not count towards this year".
- **During:** Claude turns those statements into automated tests and shows the results.
- **After:** the person tries each statement in the preview, including one input designed to break it.
- **Second opinion:** the reviewer agent examines the change without having seen the original conversation.
- **Limits:** passing tests show only that the tested cases work. The guide includes one real example of Claude being confidently wrong.

## Guide requirements

**Must have**

- One self-contained HTML file with no build step or tracking.
- Five stages. Each opens with its outcome and the accounts it needs, and can be left and resumed.
- Short instructions by default, with expandable "Why this matters" sections.
- A "You should see" line after each action that could fail.
- Troubleshooting for the most likely failures, plus a way to describe any other problem to Claude.
- A one-page reference with the glossary, prompts, and habits, which also prints cleanly.
- Progress saved in the browser, copy buttons, light and dark mode, phone width, keyboard use, and WCAG 2.1 AA.
- A visible "Last checked" date.

**Leave out**

- Quizzes, badges, celebrations, jokes, and praise
- Metaphors for terms that can simply be defined
- A simulated Claude Code, video, translations, or analytics

**Look:** one reading column, one accent colour, a system font, and a persistent stage list. Screenshots only where a control is hard to find.

## Starter app requirements

- Next.js on Vercel, with data and sign-in from Supabase.
- One working example: a private list of records with add, edit, delete, search, and a total.
- Fictional sample data, clearly labelled.
- If the database is not connected, a setup message appears instead of an error.
- `npm run check` runs the type check, lint, and tests without needing a live database.

### Access and security

- **Private by default.** Nothing is visible without signing in.
- **No public sign-up.** The owner creates each account in Supabase, which also avoids setting up email delivery.
- Supabase row-level security limits people to their own records. Shared projects such as the rota add access for signed-in colleagues explicitly.
- Tests confirm that a signed-out visitor, and a second user, cannot read private records.
- The browser receives only Supabase's publishable key. The secret key is never used in the app or pasted into Claude.
- Claude writes database changes as files and explains each one. The person runs it in Supabase. Changes that delete data need a separate, explicit confirmation.

## Claude Code files

| File | Purpose |
|---|---|
| `CLAUDE.md` | Project facts, data rules, how to run checks, and how to explain things: precise, no jargon without a definition, no condescension. Under 200 lines. |
| `.claude/skills/brief/SKILL.md` | Interviews the owner and writes `SPEC.md`, including the statements to test |
| `.claude/skills/build/SKILL.md` | Plans from `SPEC.md`, builds, writes tests, and reports evidence |
| `.claude/skills/diagnose/SKILL.md` | Reproduces a problem and finds its cause before changing anything |
| `.claude/skills/publish/SKILL.md` | Runs checks, calls the reviewer, and summarises the change and its risks |
| `.claude/agents/reviewer.md` | Read-only review of the change against `SPEC.md`, the data rules, and access rules |
| `.claude/settings.json` | Blocks reading `.env` files and force-pushing |

- Custom commands have merged into skills, so there is no `.claude/commands` folder.
- Claude Code reads `AGENTS.md` by default only when there is no `CLAUDE.md`. We use `CLAUDE.md` alone.
- `CLAUDE.md` guides Claude but does not enforce anything. The guide says this directly: the data rules depend on the person, not the software.
- Model names and version numbers stay out of the guide, because they change often.

### Habits the guide teaches

1. Brief Claude as you would a capable colleague who has no background: goal, constraints, and what good looks like.
2. For larger work, agree the plan before the build.
3. Ask for evidence, not reassurance.
4. Start a new session for each separate task, or after two failed corrections.
5. Publish small changes that are easy to undo.
6. When you correct Claude twice on the same point, add it to `CLAUDE.md`.

## Costs to state upfront

- Claude Code needs a paid Claude plan. The guide links to current pricing.
- Vercel and Supabase have free plans intended to cover this project. The guide states their limits on work use.
- Supabase can pause a free project after about a week of low activity. The guide shows how to restore it.

## Main risks

| Risk | Response |
|---|---|
| Someone enters client or patient information | Data rules come first and are repeated before building; sample data is fictional. This lowers the risk but cannot remove it. |
| A personal tool quietly becomes a work tool | Stage 5 lists what must change first: approval, contracts with each provider, backups, and a professional review |
| Four services mean many places to fail | Claude Code comes early, each stage ends with a check, and every path is tested with new accounts |
| The guide goes out of date | "Last checked" date, few screenshots, and links to official instructions |
| People trust a polished result too much | Checking is part of stage 4, not an optional extra |

## Done when

- [ ] Two lawyers and two doctors finish without live help.
- [ ] Each can explain, in their own words, what Claude changed and how they checked it.
- [ ] Each makes a second change without step-by-step instructions.
- [ ] None of them describes the guide as patronising or says a term was left unexplained.
- [ ] All three paths have been completed with brand-new accounts.
- [ ] All three starting points, and one original idea, pass `npm run check`.
- [ ] Signed-out visitors and other users are refused access to private records.
- [ ] The guide passes an accessibility check and works at phone width.

## To confirm while building

- **Supabase through Vercel:** the exact screens, whether it creates the Supabase account, and the names of the settings it adds.
- **Privacy:** Anthropic's current terms for personal plans, including training and retention, and how they apply to cloud sessions.
- **Work use:** what Vercel's and Supabase's free plans permit.
- **Preview links:** previews share the live database unless a second one is set up. Decide whether that is acceptable once people have real records.
- **Cloud sessions in the desktop app:** walk through with a new account.

## Repository setup

- The guide lives at `docs/index.html`, published with GitHub Pages. The starter app lives at the top level.
- The owner needs to turn on "Template repository" and GitHub Pages in the repository settings.
- The guide tells people to make their copy private. Browser users then need to install the Claude GitHub App.
- Personal copies include `docs/`. `CLAUDE.md` tells Claude to ignore it.

## Build order

1. Starter app with sign-in, access rules, and checks
2. Claude Code files, tested on all three starting points and one original idea
3. A full run-through with new accounts, noting every screen
4. The guide, written from those notes
5. Testing with two lawyers and two doctors, then fixes

## Sources

- [Claude Code changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) (read at version 2.1.355)
- Claude Code docs: [desktop](https://code.claude.com/docs/en/desktop-quickstart), [web](https://code.claude.com/docs/en/web-quickstart), [memory](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents), [permissions](https://code.claude.com/docs/en/permissions), [best practices](https://code.claude.com/docs/en/best-practices)
- [Supabase project pausing](https://supabase.com/docs/guides/platform/free-project-pausing) and [Supabase on the Vercel Marketplace](https://supabase.com/docs/guides/integrations/vercel-marketplace) (search summaries only)
