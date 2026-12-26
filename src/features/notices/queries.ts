import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type NoticeRow = Database["public"]["Tables"]["notices"]["Row"];

export async function listNotices(category?: string): Promise<{
  configured: boolean;
  items: NoticeRow[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, items: [] };
  }

  const supabase = await createClient();
  let query = supabase
    .from("notices")
    .select("*")
    .order("is_pinned", { ascending: false })
    .order("published_at", { ascending: false })
    .limit(50);

  if (
    category &&
    ["general", "academic", "exam", "event", "urgent"].includes(category)
  ) {
    query = query.eq(
      "category",
      category as NoticeRow["category"],
    );
  }

  const { data, error } = await query;

  if (error) {
    return { configured: true, items: [], error: error.message };
  }

  return { configured: true, items: data ?? [] };
}
