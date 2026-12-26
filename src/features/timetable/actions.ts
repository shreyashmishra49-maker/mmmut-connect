"use server";

import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  createTimetableSlotSchema,
  type TimetableActionState,
} from "@/features/timetable/schemas";

export async function createTimetableSlotAction(
  _prevState: TimetableActionState,
  formData: FormData,
): Promise<TimetableActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  await requireRole(["admin"]);

  const parsed = createTimetableSlotSchema.safeParse({
    sectionId: String(formData.get("sectionId") ?? ""),
    subjectId: String(formData.get("subjectId") ?? ""),
    dayOfWeek: formData.get("dayOfWeek"),
    startTime: String(formData.get("startTime") ?? ""),
    endTime: String(formData.get("endTime") ?? ""),
    room: String(formData.get("room") ?? ""),
    slotType: String(formData.get("slotType") ?? "lecture"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid timetable slot.",
    };
  }

  if (parsed.data.endTime <= parsed.data.startTime) {
    return {
      status: "error",
      message: "End time must be after start time.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("timetable_slots").insert({
    section_id: parsed.data.sectionId,
    subject_id: parsed.data.subjectId,
    day_of_week: parsed.data.dayOfWeek,
    start_time: parsed.data.startTime,
    end_time: parsed.data.endTime,
    room: parsed.data.room || null,
    slot_type: parsed.data.slotType,
  });

  if (error) {
    return { status: "error", message: "Failed to save timetable slot." };
  }

  revalidatePath("/timetable");
  return { status: "success", message: "Timetable slot added." };
}

export async function deleteTimetableSlotAction(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;

  await requireRole(["admin"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase.from("timetable_slots").delete().eq("id", id);

  revalidatePath("/timetable");
}
