# Smart-BookMars

Smart bookmark manager built with Next.js, Supabase Auth, and Supabase Postgres.

## Repo

- GitHub: `https://github.com/Vedantd2003/Smart-BookMars`

## Features

- Google OAuth login
- Add and delete bookmarks
- Per-user data isolation with RLS
- Realtime bookmark updates

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Create env file from template:

```bash
cp .env.example .env.local
```

3. Fill values in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

4. Run dev server:

```bash
npm run dev
```

5. Open `http://localhost:3000`

## Environment files

- Do not commit real secrets.
- `.env` and `.env.local` are ignored by git.
- Use `.env.example` as the template.

## Scripts

- `npm run dev` - start local development server
- `npm run build` - production build
- `npm run start` - run production server

## Stack

- Next.js
- TypeScript
- Supabase
- Tailwind CSS
