"use server";

import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireAuth } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  createCalendarEventSchema,
  type CalendarActionState,
} from "@/features/calendar/schemas";

export async function createCalendarEventAction(
  _prevState: CalendarActionState,
  formData: FormData,
): Promise<CalendarActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireAuth();

  const parsed = createCalendarEventSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    eventDate: String(formData.get("eventDate") ?? ""),
    startTime: String(formData.get("startTime") ?? ""),
    endTime: String(formData.get("endTime") ?? ""),
    scope: String(formData.get("scope") ?? "personal"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid event input.",
    };
  }

  // Enforce scope permissions authoritatively on the server as well as RLS.
  let scope = parsed.data.scope;
  if (scope === "campus" && session.role !== "admin") {
    scope = "personal";
  }
  if (scope === "branch" && session.role === "student") {
    scope = "personal";
  }

  if (
    parsed.data.startTime &&
    parsed.data.endTime &&
    parsed.data.endTime <= parsed.data.startTime
  ) {
    return { status: "error", message: "End time must be after start time." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("calendar_events").insert({
    title: parsed.data.title,
    description: parsed.data.description || null,
    event_date: parsed.data.eventDate,
    start_time: parsed.data.startTime || null,
    end_time: parsed.data.endTime || null,
    scope,
    branch_id: scope === "branch" ? session.profile?.branch_id ?? null : null,
    owner_id: session.userId,
  });

  if (error) {
    return { status: "error", message: "Failed to create event." };
  }

  revalidatePath("/calendar");
  return { status: "success", message: "Event added to calendar." };
}

export async function deleteCalendarEventAction(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;

  await requireAuth();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase.from("calendar_events").delete().eq("id", id);

  revalidatePath("/calendar");
}
