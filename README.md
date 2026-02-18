# Smart Bookmark App

A full-stack bookmark manager built with **Next.js 14 (App Router)**, **Supabase** (PostgreSQL + Auth + Realtime), and **Tailwind CSS**.

## Features

- **Google OAuth** — one-click sign-in, no passwords
- **Bookmark CRUD** — add (URL + title) and delete bookmarks
- **Row Level Security** — users only ever see their own data
- **Real-time Sync** — changes instantly appear across all open tabs via Supabase Realtime
- **Responsive UI** — clean Tailwind CSS dashboard

---

## Quick Start (Local Development)

### 1. Clone & install

```bash
git clone <your-repo-url>
cd smart-bookmark-app
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → **New project**
2. Note your **Project URL** and **anon key** (Settings → API)

### 3. Set up the database

1. In Supabase Dashboard → **SQL Editor**, paste and run the contents of `supabase-setup.sql`

### 4. Enable Google OAuth

1. In Supabase Dashboard → **Authentication → Providers → Google**
2. Enable Google, add your **Client ID** and **Client Secret** from [Google Cloud Console](https://console.cloud.google.com/)
3. Add the Supabase **Callback URL** shown in the dashboard to your Google OAuth app's "Authorized redirect URIs"

### 5. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 6. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

### 2. Import on Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repository
3. Vercel auto-detects Next.js — no build config needed

### 3. Add environment variables

In the Vercel project → **Settings → Environment Variables**, add:

| Key | Value |
|-----|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key |

### 4. Update OAuth redirect URIs

Add your Vercel production URL to:
- **Google Cloud Console** → OAuth 2.0 Client → Authorized redirect URIs:  
  `https://your-app.vercel.app/auth/callback`
- **Supabase Dashboard** → Authentication → URL Configuration → Redirect URLs:  
  `https://your-app.vercel.app/auth/callback`

### 5. Deploy

Click **Deploy** on Vercel (or push a new commit — Vercel deploys automatically).

---

## Project Structure

```
smart-bookmark-app/
├── app/
│   ├── auth/callback/route.ts   # OAuth callback handler
│   ├── dashboard/page.tsx       # Protected dashboard (Server Component)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                 # Login / landing page
├── components/
│   ├── AddBookmarkForm.tsx      # Form to add bookmarks
│   ├── BookmarkCard.tsx         # Individual bookmark card
│   ├── BookmarkDashboard.tsx    # Main dashboard (Client Component + Realtime)
│   └── LoginButton.tsx          # Google OAuth button
├── lib/
│   ├── supabase/
│   │   ├── client.ts            # Browser Supabase client
│   │   ├── middleware.ts        # Session refresh for middleware
│   │   └── server.ts            # Server Supabase client
│   └── types.ts                 # Shared TypeScript types
├── middleware.ts                 # Next.js middleware (auth guard)
├── supabase-setup.sql           # Database + RLS setup SQL
└── .env.local.example           # Environment variable template
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (Google OAuth) |
| Realtime | Supabase Realtime |
| Styling | Tailwind CSS |
| Hosting | Vercel |
