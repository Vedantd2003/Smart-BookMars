import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import BookmarkDashboard from "@/components/BookmarkDashboard";

export default async function DashboardPage() {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <BookmarkDashboard
      user={user}
      initialBookmarks={bookmarks ?? []}
    />
  );
}
