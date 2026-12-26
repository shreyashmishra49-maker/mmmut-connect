import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export interface UnifiedCalendarItem {
  id: string;
  source: "event" | "holiday";
  title: string;
  date: string;
  endDate: string | null;
  timeRange: string | null;
  description: string | null;
  badge: string;
  canDelete: boolean;
}

export async function listUnifiedCalendar(
  currentUserId: string | null,
  isAdmin: boolean,
): Promise<{
  configured: boolean;
  items: UnifiedCalendarItem[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, items: [] };
  }

  const supabase = await createClient();
  const [eventsRes, holidaysRes] = await Promise.all([
    supabase
      .from("calendar_events")
      .select("*")
      .order("event_date", { ascending: true }),
    supabase
      .from("holidays")
      .select("*")
      .order("holiday_date", { ascending: true }),
  ]);

  if (eventsRes.error) {
    return { configured: true, items: [], error: eventsRes.error.message };
  }

  const eventItems: UnifiedCalendarItem[] = (eventsRes.data ?? []).map((ev) => ({
    id: ev.id,
    source: "event",
    title: ev.title,
    date: ev.event_date,
    endDate: ev.end_date,
    timeRange:
      ev.start_time && ev.end_time
        ? `${ev.start_time.slice(0, 5)} – ${ev.end_time.slice(0, 5)}`
        : ev.start_time
          ? ev.start_time.slice(0, 5)
          : null,
    description: ev.description,
    badge: ev.scope,
    canDelete: Boolean(isAdmin || (currentUserId && ev.owner_id === currentUserId)),
  }));

  const holidayItems: UnifiedCalendarItem[] = (holidaysRes.data ?? []).map((h) => ({
    id: h.id,
    source: "holiday",
    title: h.title,
    date: h.holiday_date,
    endDate: h.end_date,
    timeRange: null,
    description: h.description,
    badge: "holiday",
    canDelete: false,
  }));

  const merged = [...eventItems, ...holidayItems].sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  return { configured: true, items: merged };
}
