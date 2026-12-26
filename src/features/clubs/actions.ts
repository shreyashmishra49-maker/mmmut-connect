"use server";

import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireAuth, requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  createClubEventSchema,
  createClubSchema,
  type ClubActionState,
} from "@/features/clubs/schemas";

export async function createClubAction(
  _prevState: ClubActionState,
  formData: FormData,
): Promise<ClubActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  await requireRole(["admin"]);

  const parsed = createClubSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    category: String(formData.get("category") ?? "technical"),
    description: String(formData.get("description") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid club input.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("clubs").insert({
    name: parsed.data.name,
    category: parsed.data.category,
    description: parsed.data.description || null,
  });

  if (error) {
    return { status: "error", message: "Failed to create club." };
  }

  revalidatePath("/clubs");
  return { status: "success", message: "Club added." };
}

export async function createClubEventAction(
  _prevState: ClubActionState,
  formData: FormData,
): Promise<ClubActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["faculty", "admin"]);

  const parsed = createClubEventSchema.safeParse({
    clubId: String(formData.get("clubId") ?? ""),
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    eventDate: String(formData.get("eventDate") ?? ""),
    venue: String(formData.get("venue") ?? ""),
    isPublished: formData.get("isPublished") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid event input.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("club_events").insert({
    club_id: parsed.data.clubId,
    title: parsed.data.title,
    description: parsed.data.description || null,
    event_date: parsed.data.eventDate,
    venue: parsed.data.venue || null,
    // Only admins can publish directly; faculty submissions stay draft pending review.
    is_published: session.role === "admin" ? parsed.data.isPublished : false,
    created_by: session.userId,
  });

  if (error) {
    return { status: "error", message: "Failed to create event." };
  }

  revalidatePath("/clubs");
  return {
    status: "success",
    message:
      session.role === "admin" && parsed.data.isPublished
        ? "Event published."
        : "Event saved as draft pending admin approval.",
  };
}

export async function toggleEventRegistrationAction(
  formData: FormData,
): Promise<void> {
  if (!isSupabaseConfigured()) return;

  const session = await requireAuth();
  const eventId = String(formData.get("eventId") ?? "");
  const nextStatus =
    String(formData.get("nextStatus") ?? "registered") === "cancelled"
      ? "cancelled"
      : "registered";

  if (!eventId) return;

  const supabase = await createClient();
  await supabase.from("event_registrations").upsert(
    {
      event_id: eventId,
      user_id: session.userId,
      status: nextStatus,
    },
    { onConflict: "event_id,user_id" },
  );

  revalidatePath("/clubs");
}

export async function toggleEventPublishAction(
  formData: FormData,
): Promise<void> {
  if (!isSupabaseConfigured()) return;

  await requireRole(["admin"]);
  const eventId = String(formData.get("eventId") ?? "");
  const publish = String(formData.get("publish") ?? "") === "true";
  if (!eventId) return;

  const supabase = await createClient();
  await supabase
    .from("club_events")
    .update({ is_published: publish })
    .eq("id", eventId);

  revalidatePath("/clubs");
}
