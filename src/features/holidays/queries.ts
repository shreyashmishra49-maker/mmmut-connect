import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type HolidayRow = Database["public"]["Tables"]["holidays"]["Row"];

export async function listHolidays(): Promise<{
  configured: boolean;
  items: HolidayRow[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, items: [] };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("holidays")
    .select("*")
    .order("holiday_date", { ascending: true });

  if (error) {
    return { configured: true, items: [], error: error.message };
  }

  return { configured: true, items: data ?? [] };
}
