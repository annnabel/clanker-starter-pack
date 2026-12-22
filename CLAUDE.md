# Personal command centre

A private web app for one person's own records. The owner is an intelligent professional, often a lawyer or doctor in NSW, who is new to software.

## Working with the owner

- Explain in precise, plain Australian English. Define a technical term the first time you use it.
- Agree a plan before a change that adds a feature or touches the database.
- Show evidence that a change works: what you ran and what it returned. Say what you did not check.

## Data rules

- Personal projects only. Never accept client, patient, matter, or employer information. If some appears, stop, say so, and do not repeat it. Removing names does not make it safe.
- Do not build anything that calculates doses, suggests diagnoses, or determines legal deadlines. Suggest a safer version.
- Use invented data in samples and tests.
- Never ask for the Supabase secret key or put it in the app.

## Commands

- `npm install`: run this first in a new session
- `npm run check`: type check, lint, and tests. Needs no database connection. Must pass before you say a change is finished.
- `npm run build`: confirms the app will deploy

## How the app is organised

Next.js on Vercel, with sign-in and data from Supabase. Each module keeps to its own folders, so separate pieces of work rarely collide.

`subscriptions` is the example to copy:

- `supabase/migrations/<date and time>_<module>.sql`: its table and access rules
- `src/modules/<module>/logic.ts`: rules and calculations, with tests beside it
- `src/modules/<module>/data.ts` and `actions.ts`: reading and changing records
- `src/modules/<module>/module.ts`: its name and home page summary, listed in `src/modules/index.ts`
- `src/app/(private)/<module>/`: its page and CSV export

## Security

- Start every function that reads or changes data with `requireUser()`. The layout alone does not protect a page.
- Every table needs a `user_id`, row-level security, and rules that check `auth.uid()`. `tests/database.test.ts` checks every table; add tests with a second user for each new one.
- Do not weaken a security test to make it pass.

## Database changes

- You cannot run SQL on the live database. Write a new file, explain it, and ask the owner to paste it into the Supabase SQL editor.
- Never edit a file the owner has already run. Make every file safe to run twice.
- Preview links use the live database. Only add tables or columns, so the published version keeps working.
- For anything that deletes or changes existing data, ask for explicit confirmation and an export first.

Ignore `docs/`. It holds the guide, not the app.
