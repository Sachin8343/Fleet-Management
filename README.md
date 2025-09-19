# Fleet Maintenance (Next.js + Supabase)

A minimal, free-tier-friendly starter for vehicle inspections, repairs, and PM tracking.

## Quick Start

1) **Create Supabase project** (free tier). Copy your **Project URL** and **Anon key**.
2) In Supabase → **SQL Editor** → run the SQL in `supabase/schema.sql` from this project.
3) Local run:
```bash
npm install
cp .env.local.example .env.local
# edit .env.local with your Supabase URL and Anon Key
npm run dev
```
4) Deploy: push to GitHub and import into **Vercel**.

Login uses email magic link (Supabase Auth).

## Notes
- RLS policies allow all authenticated users to read/write (simple pilot). Tighten later by role.
- Add file uploads for photos using Supabase Storage.
