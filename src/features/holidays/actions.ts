"use server";

import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  createHolidaySchema,
  type HolidayActionState,
} from "@/features/holidays/schemas";

export async function createHolidayAction(
  _prevState: HolidayActionState,
  formData: FormData,
): Promise<HolidayActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["admin"]);

  const parsed = createHolidaySchema.safeParse({
    title: String(formData.get("title") ?? ""),
    holidayDate: String(formData.get("holidayDate") ?? ""),
    endDate: String(formData.get("endDate") ?? ""),
    category: String(formData.get("category") ?? "university"),
    description: String(formData.get("description") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid holiday input.",
    };
  }

  if (parsed.data.endDate && parsed.data.endDate < parsed.data.holidayDate) {
    return {
      status: "error",
      message: "End date cannot be earlier than start date.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("holidays").insert({
    title: parsed.data.title,
    holiday_date: parsed.data.holidayDate,
    end_date: parsed.data.endDate || null,
    category: parsed.data.category,
    description: parsed.data.description || null,
    created_by: session.userId,
  });

  if (error) {
    return { status: "error", message: "Failed to add holiday." };
  }

  revalidatePath("/holidays");
  revalidatePath("/calendar");
  return { status: "success", message: "Holiday added." };
}

export async function deleteHolidayAction(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;

  await requireRole(["admin"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase.from("holidays").delete().eq("id", id);

  revalidatePath("/holidays");
  revalidatePath("/calendar");
}
