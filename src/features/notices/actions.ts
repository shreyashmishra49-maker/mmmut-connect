"use server";

import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  createNoticeSchema,
  type NoticeActionState,
} from "@/features/notices/schemas";

export async function createNoticeAction(
  _prevState: NoticeActionState,
  formData: FormData,
): Promise<NoticeActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["faculty", "admin"]);

  const parsed = createNoticeSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    body: String(formData.get("body") ?? ""),
    category: String(formData.get("category") ?? "general"),
    isPinned: formData.get("isPinned") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid notice input.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("notices").insert({
    title: parsed.data.title,
    body: parsed.data.body,
    category: parsed.data.category,
    is_pinned: session.role === "admin" ? parsed.data.isPinned : false,
    author_id: session.userId,
  });

  if (error) {
    return { status: "error", message: "Failed to publish notice." };
  }

  revalidatePath("/notices");
  return { status: "success", message: "Notice published." };
}

export async function deleteNoticeAction(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;

  await requireRole(["faculty", "admin"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase.from("notices").delete().eq("id", id);

  revalidatePath("/notices");
}
