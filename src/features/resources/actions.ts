"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  ALLOWED_RESOURCE_MIME_TYPES,
  MAX_RESOURCE_FILE_BYTES,
  uploadResourceSchema,
  type ResourceActionState,
} from "@/features/resources/schemas";

const STORAGE_BUCKET = "academic-resources";

function sanitizeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() ?? "file";
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 100);
  return cleaned.length > 0 ? cleaned : "file";
}

export async function uploadResourceAction(
  _prevState: ResourceActionState,
  formData: FormData,
): Promise<ResourceActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["faculty", "admin"]);

  const parsed = uploadResourceSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    resourceType: String(formData.get("resourceType") ?? "notes"),
    subjectId: String(formData.get("subjectId") ?? ""),
    semesterNumber: formData.get("semesterNumber"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid resource details.",
    };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { status: "error", message: "Select a file to upload." };
  }

  if (file.size > MAX_RESOURCE_FILE_BYTES) {
    return {
      status: "error",
      message: "File exceeds the 15 MB upload limit.",
    };
  }

  if (
    file.type &&
    !(ALLOWED_RESOURCE_MIME_TYPES as readonly string[]).includes(file.type)
  ) {
    return {
      status: "error",
      message:
        "Unsupported file type. Upload PDF, DOC/DOCX, PPT/PPTX, TXT, PNG, or JPEG.",
    };
  }

  const safeName = sanitizeFilename(file.name);
  const storagePath = `${session.userId}/${randomUUID()}-${safeName}`;

  const supabase = await createClient();
  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(storagePath, file, {
      contentType: file.type || "application/octet-stream",
      upsert: false,
    });

  if (uploadError) {
    return {
      status: "error",
      message: "Storage upload failed. Verify bucket migration 0003 is applied.",
    };
  }

  const { error: dbError } = await supabase.from("resources").insert({
    title: parsed.data.title,
    description: parsed.data.description || null,
    resource_type: parsed.data.resourceType,
    subject_id: parsed.data.subjectId || null,
    semester_number: parsed.data.semesterNumber ?? null,
    storage_path: storagePath,
    original_filename: safeName,
    mime_type: file.type || null,
    file_size_bytes: file.size,
    uploaded_by: session.userId,
  });

  if (dbError) {
    // Clean up orphaned object if metadata insert fails.
    await supabase.storage.from(STORAGE_BUCKET).remove([storagePath]);
    return { status: "error", message: "Failed to save resource metadata." };
  }

  revalidatePath("/resources");
  return { status: "success", message: "Resource uploaded." };
}

export async function deleteResourceAction(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;

  await requireRole(["faculty", "admin"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("resources")
    .select("id, storage_path")
    .eq("id", id)
    .maybeSingle();

  if (!existing) return;

  await supabase.from("resources").delete().eq("id", id);
  await supabase.storage.from(STORAGE_BUCKET).remove([existing.storage_path]);

  revalidatePath("/resources");
}
