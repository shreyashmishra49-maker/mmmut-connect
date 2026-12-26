import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type ClubRow = Database["public"]["Tables"]["clubs"]["Row"];
export type ClubEventRow = Database["public"]["Tables"]["club_events"]["Row"];

export interface EnrichedClubEvent extends ClubEventRow {
  clubName: string;
  isRegistered: boolean;
}

export async function getClubsAndEventsData(userId: string): Promise<{
  configured: boolean;
  clubs: ClubRow[];
  events: EnrichedClubEvent[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, clubs: [], events: [] };
  }

  const supabase = await createClient();
  const [clubsRes, eventsRes, regsRes] = await Promise.all([
    supabase.from("clubs").select("*").order("name", { ascending: true }),
    supabase
      .from("club_events")
      .select("*")
      .order("event_date", { ascending: true }),
    supabase
      .from("event_registrations")
      .select("event_id, status")
      .eq("user_id", userId),
  ]);

  if (clubsRes.error) {
    return {
      configured: true,
      clubs: [],
      events: [],
      error: clubsRes.error.message,
    };
  }

  const clubs = clubsRes.data ?? [];
  const clubMap = new Map(clubs.map((c) => [c.id, c.name]));
  const registeredEventIds = new Set(
    (regsRes.data ?? [])
      .filter((r) => r.status === "registered")
      .map((r) => r.event_id),
  );

  const events: EnrichedClubEvent[] = (eventsRes.data ?? []).map((ev) => ({
    ...ev,
    clubName: clubMap.get(ev.club_id) ?? "Campus Club",
    isRegistered: registeredEventIds.has(ev.id),
  }));

  return { configured: true, clubs, events };
}
