# Bond Trading Frontend — Supabase Integration

## 1) Environment variables
Create a file called `.env.local` in the project root (same folder as package.json) with:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
(See `.env.example`)

## 2) Supabase schema & policies
Open the **SQL Editor** in Supabase and run `supabase/setup_users_rls.sql`. This:
- Mirrors `auth.users` into `public.users` (so your `users` table uses the same IDs as Supabase Auth)
- Creates/aligns the `bonds`, `transactions`, `holdings` tables
- Enables RLS with safe policies

If you already created the tables, the script will skip or align them safely.

## 3) Install & run
```
npm install
npm run dev
```
Visit the URL Vite prints (e.g., http://localhost:5173).

If you see a blank page, open the dev console for an error. Most often it's missing `.env.local` or using wrong keys.

## 4) What changed
- Defensive Supabase client that logs a helpful message if env vars are missing
- Types aligned to your provided schema (no `created_at`)
- Filters no longer sort by a non‑existing column
- SQL helpers to sync `public.users` with `auth.users` and to enable RLS

## 5) Auth
Use the email/password form. Accounts are created in Supabase Auth, and a matching row is kept in `public.users` via trigger.

## 6) Data flow
- **List bonds:** `select * from bonds order by rating`
- **Buy:** inserts a row in `transactions` with `buyer_id = auth.user().id`, updates/creates a `holdings` row for that bond.
- **Portfolio:** reads your `holdings` and joins metadata client‑side.
