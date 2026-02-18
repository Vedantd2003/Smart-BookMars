"use client";

import { useEffect, useState, useCallback } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import type { Bookmark } from "@/lib/types";
import BookmarkCard from "./BookmarkCard";
import AddBookmarkForm from "./AddBookmarkForm";

interface Props {
  user: User;
  initialBookmarks: Bookmark[];
}

export default function BookmarkDashboard({ user, initialBookmarks }: Props) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks);
  const supabase = createClient();

  // ── Real-time subscription ──────────────────────────────────────────────────
  useEffect(() => {
    const channel = supabase
      .channel("bookmarks-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          setBookmarks((prev) => {
            // Avoid duplicates if the insert was from this tab
            if (prev.find((b) => b.id === payload.new.id)) return prev;
            return [payload.new as Bookmark, ...prev];
          });
        }
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, user.id]);

  // ── Add bookmark ────────────────────────────────────────────────────────────
  const handleAdd = useCallback(
    async (url: string, title: string) => {
      const { data, error } = await supabase
        .from("bookmarks")
        .insert({ url, title, user_id: user.id })
        .select()
        .single();

      if (error) {
        console.error("Insert error:", error.message);
        return { error: error.message };
      }

      // Optimistically add (realtime will dedupe)
      setBookmarks((prev) => [data as Bookmark, ...prev]);
      return { error: null };
    },
    [supabase, user.id]
  );

  // ── Delete bookmark ─────────────────────────────────────────────────────────
  const handleDelete = useCallback(
    async (id: string) => {
      const { error } = await supabase
        .from("bookmarks")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Delete error:", error.message);
        return;
      }

      // Optimistically remove (realtime will also fire)
      setBookmarks((prev) => prev.filter((b) => b.id !== id));
    },
    [supabase]
  );

  // ── Sign out ────────────────────────────────────────────────────────────────
  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  const avatarUrl = user.user_metadata?.avatar_url as string | undefined;
  const displayName = (user.user_metadata?.full_name as string) ?? user.email;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Nav */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg
              className="w-6 h-6 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
              />
            </svg>
            <span className="font-bold text-slate-800 text-lg">
              Smart Bookmarks
            </span>
          </div>

          <div className="flex items-center gap-3">
            {avatarUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt={displayName ?? "avatar"}
                className="w-8 h-8 rounded-full border-2 border-purple-200"
              />
            )}
            <span className="text-sm text-slate-600 hidden sm:block">
              {displayName}
            </span>
            <button
              onClick={handleSignOut}
              className="text-sm text-slate-500 hover:text-red-500 transition-colors font-medium"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Add form */}
        <AddBookmarkForm onAdd={handleAdd} />

        {/* Bookmark list */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-700">
              My Bookmarks
              <span className="ml-2 text-sm font-normal text-slate-400">
                ({bookmarks.length})
              </span>
            </h2>
            <span className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Live sync
            </span>
          </div>

          {bookmarks.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <svg
                className="w-12 h-12 mx-auto mb-3 opacity-40"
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
              <p className="font-medium">No bookmarks yet</p>
              <p className="text-sm mt-1">Add your first bookmark above!</p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {bookmarks.map((bookmark) => (
                <BookmarkCard
                  key={bookmark.id}
                  bookmark={bookmark}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
