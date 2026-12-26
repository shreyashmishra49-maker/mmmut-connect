"use server";

import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  createExamSchema,
  saveResultSchema,
  type ExamActionState,
} from "@/features/exams/schemas";

export async function createExamAction(
  _prevState: ExamActionState,
  formData: FormData,
): Promise<ExamActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["admin"]);

  const parsed = createExamSchema.safeParse({
    title: String(formData.get("title") ?? ""),
    examType: String(formData.get("examType") ?? "major"),
    startsOn: String(formData.get("startsOn") ?? ""),
    endsOn: String(formData.get("endsOn") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid exam details.",
    };
  }

  if (
    parsed.data.startsOn &&
    parsed.data.endsOn &&
    parsed.data.endsOn < parsed.data.startsOn
  ) {
    return {
      status: "error",
      message: "End date cannot be earlier than start date.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("exams").insert({
    title: parsed.data.title,
    exam_type: parsed.data.examType,
    starts_on: parsed.data.startsOn || null,
    ends_on: parsed.data.endsOn || null,
    results_published: false,
    created_by: session.userId,
  });

  if (error) {
    return { status: "error", message: "Failed to create exam." };
  }

  revalidatePath("/exams");
  return { status: "success", message: "Exam created (results unpublished)." };
}

export async function toggleExamResultsPublishAction(
  formData: FormData,
): Promise<void> {
  if (!isSupabaseConfigured()) return;

  await requireRole(["admin"]);
  const examId = String(formData.get("examId") ?? "");
  const publish = String(formData.get("publish") ?? "") === "true";
  if (!examId) return;

  const supabase = await createClient();
  await supabase
    .from("exams")
    .update({ results_published: publish })
    .eq("id", examId);

  revalidatePath("/exams");
}

export async function saveExamResultAction(
  _prevState: ExamActionState,
  formData: FormData,
): Promise<ExamActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["faculty", "admin"]);

  const parsed = saveResultSchema.safeParse({
    examId: String(formData.get("examId") ?? ""),
    subjectId: String(formData.get("subjectId") ?? ""),
    studentId: String(formData.get("studentId") ?? ""),
    marksObtained: formData.get("marksObtained"),
    maxMarks: formData.get("maxMarks"),
    grade: String(formData.get("grade") ?? ""),
    remarks: String(formData.get("remarks") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid marks input.",
    };
  }

  if (parsed.data.marksObtained > parsed.data.maxMarks) {
    return {
      status: "error",
      message: "Marks obtained cannot exceed maximum marks.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("exam_results").upsert(
    {
      exam_id: parsed.data.examId,
      subject_id: parsed.data.subjectId,
      student_id: parsed.data.studentId,
      marks_obtained: parsed.data.marksObtained,
      max_marks: parsed.data.maxMarks,
      grade: parsed.data.grade || null,
      remarks: parsed.data.remarks || null,
      entered_by: session.userId,
    },
    { onConflict: "exam_id,subject_id,student_id" },
  );

  if (error) {
    return {
      status: "error",
      message: "Failed to save result. Verify subject assignment and student UUID.",
    };
  }

  revalidatePath("/exams");
  return { status: "success", message: "Exam result saved." };
}
