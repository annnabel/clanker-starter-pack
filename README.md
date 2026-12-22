# Clanker starter pack

A private "personal command centre" to build on with [Claude Code](https://code.claude.com/docs/en/overview). It comes with sign-in, a database, and one example module that tracks subscriptions.

> **Personal projects only.** Do not enter client, patient, matter, or employer information, in the app or in messages to Claude.

Status: the app, coach, and skills are ready to try. The bug-finding exercise and weekend guide described in the [spec](docs/SPEC.md) are still to come.

## Put it online

These steps have not yet been tested with new accounts, so some button names may differ.

1. **Copy it.** On GitHub, press **Use this template** and make your copy **private**.
2. **Deploy it.** In Vercel, import your copy. The app opens with a message asking for a database.
3. **Connect Supabase.** In your Vercel project, add Supabase from the Marketplace and connect it to Production and Preview.
4. **Check two settings.** The project's environment variables should include `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
5. **Create the table.** Copy everything in [`supabase/migrations/20261222000000_subscriptions.sql`](supabase/migrations/20261222000000_subscriptions.sql) into the Supabase SQL editor and press **Run**.
6. **Turn off public sign-up.** In Supabase's authentication settings, switch off new user sign-ups.
7. **Create your account.** In Supabase's list of users, add yourself with an email and a strong password, already confirmed.
8. **Redeploy** in Vercel, because new settings only apply to new deployments. Then sign in.

**Check it worked:** add a record, refresh, and confirm it is still there. Then open your address in a private browser window. You should see only the sign-in page.

## Work with Claude

Open your copy in Claude Code and type one of these:

| Type | To |
|---|---|
| `/coach` | Find out what to do next, or get help when stuck |
| `/brief` | Turn an idea into a written brief |
| `/build` | Plan, build, and test it |
| `/diagnose` | Find out why something is wrong |
| `/publish` | Have it checked and reviewed, ready for you to put live |

## Good to know

- **Your records are private to your account.** The database enforces this, not only the app.
- **Preview links use your live database.** Records you add there are real.
- **Keep a copy.** Use **Export all to CSV** now and then.
- **Free Supabase projects can pause** after about a week of low activity. Open the project in Supabase to restore it.

## Run it on your own computer (optional)

You need Node 22 or later. Copy `env.example` to `.env.local`, fill in both values, then:

```
npm install
npm run dev
```

`npm run check` runs every check and does not need a database.
