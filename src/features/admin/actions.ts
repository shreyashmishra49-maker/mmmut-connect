"use server";

import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  createBranchSchema,
  createSectionSchema,
  createSubjectSchema,
  createTermSchema,
  updateUserRoleSchema,
  type AdminActionState,
} from "@/features/admin/schemas";

export async function updateUserRoleAction(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;

  const session = await requireRole(["admin"]);

  const parsed = updateUserRoleSchema.safeParse({
    userId: String(formData.get("userId") ?? ""),
    role: String(formData.get("role") ?? "student"),
    isVerified: String(formData.get("isVerified") ?? "") === "true",
  });

  if (!parsed.success) return;

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({
      role: parsed.data.role,
      is_verified: parsed.data.isVerified,
    })
    .eq("id", parsed.data.userId);

  if (!error) {
    await supabase.from("audit_logs").insert({
      actor_id: session.userId,
      action: "profile.role_updated",
      entity_type: "profiles",
      entity_id: parsed.data.userId,
      metadata: {
        role: parsed.data.role,
        is_verified: parsed.data.isVerified,
      },
    });
  }

  revalidatePath("/admin/users");
  revalidatePath("/admin/audit");
}

export async function createBranchAction(
  _prevState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["admin"]);
  const parsed = createBranchSchema.safeParse({
    code: String(formData.get("code") ?? ""),
    name: String(formData.get("name") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid branch details.",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("branches")
    .insert({ code: parsed.data.code, name: parsed.data.name })
    .select("id")
    .single();

  if (error) {
    return { status: "error", message: "Failed to add branch (code may exist)." };
  }

  await supabase.from("audit_logs").insert({
    actor_id: session.userId,
    action: "branch.created",
    entity_type: "branches",
    entity_id: data.id,
    metadata: { code: parsed.data.code, name: parsed.data.name },
  });

  revalidatePath("/admin/academics");
  revalidatePath("/admin/audit");
  return { status: "success", message: "Branch added." };
}

export async function createTermAction(
  _prevState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["admin"]);
  const parsed = createTermSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    startsOn: String(formData.get("startsOn") ?? ""),
    endsOn: String(formData.get("endsOn") ?? ""),
    isCurrent: formData.get("isCurrent") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid academic term.",
    };
  }

  if (
    parsed.data.startsOn &&
    parsed.data.endsOn &&
    parsed.data.endsOn < parsed.data.startsOn
  ) {
    return { status: "error", message: "End date cannot precede start date." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("academic_terms")
    .insert({
      name: parsed.data.name,
      starts_on: parsed.data.startsOn || null,
      ends_on: parsed.data.endsOn || null,
      is_current: parsed.data.isCurrent,
    })
    .select("id")
    .single();

  if (error) {
    return { status: "error", message: "Failed to add academic term." };
  }

  await supabase.from("audit_logs").insert({
    actor_id: session.userId,
    action: "academic_term.created",
    entity_type: "academic_terms",
    entity_id: data.id,
    metadata: { name: parsed.data.name, is_current: parsed.data.isCurrent },
  });

  revalidatePath("/admin/academics");
  revalidatePath("/admin/audit");
  return { status: "success", message: "Academic term added." };
}

export async function createSectionAction(
  _prevState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["admin"]);
  const parsed = createSectionSchema.safeParse({
    branchId: String(formData.get("branchId") ?? ""),
    academicTermId: String(formData.get("academicTermId") ?? ""),
    name: String(formData.get("name") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid section details.",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("sections")
    .insert({
      branch_id: parsed.data.branchId,
      academic_term_id: parsed.data.academicTermId,
      name: parsed.data.name,
    })
    .select("id")
    .single();

  if (error) {
    return { status: "error", message: "Failed to add section." };
  }

  await supabase.from("audit_logs").insert({
    actor_id: session.userId,
    action: "section.created",
    entity_type: "sections",
    entity_id: data.id,
    metadata: { name: parsed.data.name },
  });

  revalidatePath("/admin/academics");
  revalidatePath("/timetable");
  revalidatePath("/attendance");
  return { status: "success", message: "Section added." };
}

export async function createSubjectAction(
  _prevState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["admin"]);
  const parsed = createSubjectSchema.safeParse({
    code: String(formData.get("code") ?? ""),
    name: String(formData.get("name") ?? ""),
    branchId: String(formData.get("branchId") ?? ""),
    semesterNumber: formData.get("semesterNumber"),
    credits: formData.get("credits"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid subject details.",
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("subjects")
    .insert({
      code: parsed.data.code,
      name: parsed.data.name,
      branch_id: parsed.data.branchId || null,
      semester_number: parsed.data.semesterNumber ?? null,
      credits: parsed.data.credits ?? null,
    })
    .select("id")
    .single();

  if (error) {
    return { status: "error", message: "Failed to add subject." };
  }

  await supabase.from("audit_logs").insert({
    actor_id: session.userId,
    action: "subject.created",
    entity_type: "subjects",
    entity_id: data.id,
    metadata: { code: parsed.data.code, name: parsed.data.name },
  });

  revalidatePath("/admin/academics");
  revalidatePath("/timetable");
  revalidatePath("/resources");
  revalidatePath("/attendance");
  revalidatePath("/exams");
  return { status: "success", message: "Subject added." };
}
