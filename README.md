# Smart-BookMars

A minimal, real-time bookmark manager with Google sign-in, per-user data isolation, and a live-updating dashboard.

## The Problem

Browser bookmark bars get messy fast and don't sync cleanly across accounts or devices. Smart-BookMars is a small, focused alternative: sign in with Google, save a link with a title, and see your list update instantly — with each user's bookmarks fully isolated from everyone else's.

## Demo

Live: https://smart-book-mars.vercel.app

## Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-black?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

- **Next.js 14** (App Router)
- **Supabase Auth** — Google OAuth
- **Supabase Postgres** — bookmark storage with Row Level Security
- **Supabase Realtime** — live INSERT/DELETE subscriptions
- **Tailwind CSS** for styling

## Architecture

- `app/page.tsx` — landing page; redirects signed-in users to `/dashboard`
- `app/dashboard/page.tsx` — server component that fetches the user's bookmarks and renders the dashboard
- `app/auth/callback/route.ts` — OAuth callback route that completes the Supabase session exchange
- `components/BookmarkDashboard.tsx` — client component handling the bookmark list, add/delete actions, and a Supabase Realtime channel subscription scoped to the current user
- `components/AddBookmarkForm.tsx` / `components/BookmarkCard.tsx` — form and list-item UI
- `lib/supabase/{client,server,middleware}.ts` — separate Supabase client setups for browser, server components, and middleware
- `supabase-setup.sql` — SQL to create the `bookmarks` table, an index on `user_id`, and Row Level Security policies so each user can only read/write their own rows

## Features

- Google OAuth login via Supabase Auth
- Add and delete bookmarks (title + URL)
- Per-user data isolation enforced at the database level with RLS policies
- Realtime updates — bookmarks added/removed in one tab appear instantly without a refresh

## Local Setup

```bash
git clone https://github.com/Vedantd2003/Smart-BookMars.git
cd Smart-BookMars
npm install
cp .env.example .env.local
```

Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Run the SQL in `supabase-setup.sql` against your Supabase project to create the `bookmarks` table and RLS policies, then enable Google as an OAuth provider in the Supabase Auth settings.

```bash
npm run dev
```

Open `http://localhost:3000`.

## What I Learned

- Setting up Row Level Security policies correctly is what actually makes "per-user data" safe — the app code doesn't need to filter by `user_id` manually because Postgres enforces it.
- Supabase has different client initialization patterns for browser, server components, and middleware (`lib/supabase/client.ts`, `server.ts`, `middleware.ts`), and mixing them up breaks session handling silently.
- Supabase Realtime channels need to be scoped (via a `filter`) and cleaned up on unmount, otherwise subscriptions leak across navigations.
