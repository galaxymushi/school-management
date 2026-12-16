# School Management

A school management web app for one secondary school in Tanzania
(Form 1 to Form 6). Built with Next.js, TypeScript, Tailwind CSS and
Supabase (Postgres + Auth).

**This session (Steps 1–2) includes project setup and the database only.**
There are no login pages and no screens yet.

## How to run

You need Node.js 20 or newer installed.

1. Install the packages:

   ```bash
   npm install
   ```

2. Set up your environment variables:

   ```bash
   copy .env.example .env.local
   ```

   On macOS/Linux use `cp .env.example .env.local` instead of `copy`.

   Then open `.env.local` and fill in the real values from your
   Supabase project (Project Settings → API):

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

   `.env.local` is listed in `.gitignore` — never commit it.
   **Never** put the Supabase `service_role` key in this app or in git.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000 in your browser.

4. Other commands:

   ```bash
   npm run build   # production build
   npm run start   # run the production build
   npm run lint    # check the code
   ```

## Database setup

1. Create a project at https://supabase.com
2. Open **SQL Editor** in Supabase.
3. Paste all of `supabase/migrations/0001_init.sql` and click **Run**.
   Run it once, on a fresh project. This creates all tables, Row Level
   Security policies, triggers and the NECTA grading seed data.
4. Follow `supabase/TESTING.md` to test the security rules with 5 test
   users before building any screens.

## Project structure

```
src/
  app/                  Next.js pages and layout (no screens built yet)
  lib/supabase/
    client.ts           Browser Supabase client (anon key only)
    server.ts           Server Supabase client (anon key only, RLS applies)
  i18n/
    config.ts           Languages: "sw" (default) and "en"
  messages/
    sw.json, en.json    Translations will go here (empty for now)

supabase/
  migrations/
    0001_init.sql       Database tables, security policies and seed data
  TESTING.md            Checklist to test the security rules
```

## Notes for later steps

- Languages: Swahili is the default, English is second. No screen is
  translated yet — only the folder structure is prepared.
- Grading: all grade and division scales are stored in database
  tables (`grade_scales`, `division_scales`). They are never hardcoded
  in app code. Forms 1–3 currently use the `o_level` scale; this will
  be confirmed with the school academic office.
- Terms per year: kept flexible in the database (`term` is any
  positive number) until the school confirms the number of terms.
- Deployment: code is on GitHub. The current site is fully static, so
  it deploys to Cloudflare Pages as a static export (`output: "export"`
  in `next.config.ts`, built into `out/`). Deploys are built locally
  (`npm run build`, then upload `out/` with Wrangler), so the values in
  `.env.local` are baked into the build. When server-side Supabase
  features beyond Auth are added, deployment must switch to a Next.js
  adapter for Cloudflare.

## Connecting a real Supabase project

The login and dashboard code is already wired to Supabase Auth and the
`profiles` table. To make it talk to a real project:

1. Create a project at https://supabase.com (free tier is fine).
2. In the new project, open **SQL Editor**, paste all of
   `supabase/migrations/0001_init.sql`, and click **Run** once.
3. Open **Project Settings, then API**. Copy the Project URL and the
   anon public key into `.env.local` (replace the placeholder lines).
   Never use the `service_role` key in this app.
4. Tell the developer "imewekwa" so the app can be rebuilt, tested and
   redeployed. `NEXT_PUBLIC_` values are baked in at build time, so a
   rebuild is required after changing them.

Until step 3 is done, the login page shows a "not connected to the
database" message, and the dashboard screens run in clearly labelled
preview mode with sample data.
