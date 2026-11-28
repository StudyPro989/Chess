# CheckMate Academy

**Tagline:** Learn. Play. Analyze. Master.

## Phase 1 status

The repository currently contains a deployable Next.js foundation with:

- Responsive premium landing page
- Desktop sidebar and mobile navigation
- Supabase email/password, Google OAuth and password recovery pages
- Authenticated dashboard shell
- Protected routes through Next.js middleware
- Initial `profiles` and `user_settings` schema with RLS
- Auth profile creation trigger
- Environment template and deployment documentation

## Requirements

- Node.js 20+
- A Supabase project
- Optional Google OAuth credentials
- Vercel account for deployment

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Create the Supabase tables by running `database/migrations/20261128_phase1_foundation.sql` in the Supabase SQL Editor.

Set in `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` only in server-only environments (never in `NEXT_PUBLIC_*` variables)

## Supabase setup

1. Create a project at https://supabase.com.
2. Enable Email authentication.
3. Add `http://localhost:3000/auth/callback` and your production callback to the Supabase Auth redirect allowlist.
4. For Google OAuth, configure provider credentials in Supabase and Google Cloud.
5. Run the Phase 1 SQL migration.
6. Keep the service-role key server-only.

Free-tier limits and paid features, including database usage, auth MAU, storage and Realtime quotas, should be reviewed in Supabase's current pricing dashboard before production use.

## Vercel deployment

1. Import this GitHub repository.
2. Add the public Supabase URL and anon key as environment variables.
3. Deploy with the standard Next.js preset.
4. Add the Vercel production URL to Supabase Auth redirect URLs.

## Supabase client security

The browser uses Supabase's public anon key. Private operations must use the server and RLS. The service-role key must never be placed in browser code or `NEXT_PUBLIC_*` variables.

## Known Phase 1 limitations

- Navigation destinations beyond the foundation are intentionally not presented as implemented gameplay or database-backed features.
- Phase 2 will add chess rules and board state.
- Phase 3 will add authoritative multiplayer and ratings.
- Later phases will complete lessons, puzzles, analysis, community and tournaments.
