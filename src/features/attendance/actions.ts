"use server";

import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  createSessionSchema,
  markRecordSchema,
  type AttendanceActionState,
} from "@/features/attendance/schemas";

export async function createAttendanceSessionAction(
  _prevState: AttendanceActionState,
  formData: FormData,
): Promise<AttendanceActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["faculty", "admin"]);

  const parsed = createSessionSchema.safeParse({
    subjectId: String(formData.get("subjectId") ?? ""),
    sectionId: String(formData.get("sectionId") ?? ""),
    sessionDate: String(formData.get("sessionDate") ?? ""),
    startTime: String(formData.get("startTime") ?? ""),
    topic: String(formData.get("topic") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid session details.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("attendance_sessions").insert({
    subject_id: parsed.data.subjectId,
    section_id: parsed.data.sectionId,
    faculty_id: session.userId,
    session_date: parsed.data.sessionDate,
    start_time: parsed.data.startTime || null,
    topic: parsed.data.topic || null,
  });

  if (error) {
    return { status: "error", message: "Failed to create attendance session." };
  }

  revalidatePath("/attendance");
  return { status: "success", message: "Attendance session created." };
}

export async function markAttendanceRecordAction(
  _prevState: AttendanceActionState,
  formData: FormData,
): Promise<AttendanceActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["faculty", "admin"]);

  const parsed = markRecordSchema.safeParse({
    sessionId: String(formData.get("sessionId") ?? ""),
    studentId: String(formData.get("studentId") ?? ""),
    status: String(formData.get("status") ?? "present"),
    remarks: String(formData.get("remarks") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid attendance entry.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("attendance_records").upsert(
    {
      session_id: parsed.data.sessionId,
      student_id: parsed.data.studentId,
      status: parsed.data.status,
      remarks: parsed.data.remarks || null,
      marked_by: session.userId,
    },
    { onConflict: "session_id,student_id" },
  );

  if (error) {
    return {
      status: "error",
      message: "Failed to save attendance record. Verify student ID and permissions.",
    };
  }

  revalidatePath("/attendance");
  return { status: "success", message: "Attendance record saved." };
}

export async function deleteAttendanceSessionAction(
  formData: FormData,
): Promise<void> {
  if (!isSupabaseConfigured()) return;

  await requireRole(["faculty", "admin"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase.from("attendance_sessions").delete().eq("id", id);

  revalidatePath("/attendance");
}
