import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import LoginButton from "@/components/LoginButton";

export default async function HomePage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-10 max-w-md w-full text-center space-y-6">
        {/* Logo / Icon */}
        <div className="flex justify-center">
          <div className="bg-purple-500/20 rounded-full p-4">
            <svg
              className="w-12 h-12 text-purple-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
              />
            </svg>
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white">Smart Bookmarks</h1>
          <p className="text-slate-300 text-sm">
            Save, organize, and access your favorite links — synced in real time
            across all your tabs.
          </p>
        </div>

        <LoginButton />

        <p className="text-xs text-slate-500">
          By signing in you agree to our imaginary Terms of Service.
        </p>
      </div>
    </main>
  );
}
