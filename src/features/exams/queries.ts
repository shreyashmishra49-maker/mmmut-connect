import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type ExamRow = Database["public"]["Tables"]["exams"]["Row"];
export type ExamScheduleRow = Database["public"]["Tables"]["exam_schedules"]["Row"];
export type ExamResultRow = Database["public"]["Tables"]["exam_results"]["Row"];

export interface EnrichedExamSchedule extends ExamScheduleRow {
  examTitle: string;
  subjectLabel: string;
}

export interface EnrichedExamResult extends ExamResultRow {
  examTitle: string;
  subjectLabel: string;
}

export async function getExamPortalData(): Promise<{
  configured: boolean;
  exams: ExamRow[];
  schedules: EnrichedExamSchedule[];
  results: EnrichedExamResult[];
  subjects: { id: string; code: string; name: string }[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      exams: [],
      schedules: [],
      results: [],
      subjects: [],
    };
  }

  const supabase = await createClient();
  const [examsRes, schedulesRes, resultsRes, subjectsRes] = await Promise.all([
    supabase.from("exams").select("*").order("created_at", { ascending: false }),
    supabase
      .from("exam_schedules")
      .select("*")
      .order("exam_date", { ascending: true })
      .order("start_time", { ascending: true }),
    supabase
      .from("exam_results")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200),
    supabase.from("subjects").select("id, code, name").order("code", { ascending: true }),
  ]);

  if (examsRes.error) {
    return {
      configured: true,
      exams: [],
      schedules: [],
      results: [],
      subjects: subjectsRes.data ?? [],
      error: examsRes.error.message,
    };
  }

  const exams = examsRes.data ?? [];
  const subjects = subjectsRes.data ?? [];
  const examMap = new Map(exams.map((e) => [e.id, e.title]));
  const subjectMap = new Map(subjects.map((s) => [s.id, `${s.code} · ${s.name}`]));

  const schedules: EnrichedExamSchedule[] = (schedulesRes.data ?? []).map((s) => ({
    ...s,
    examTitle: examMap.get(s.exam_id) ?? "Exam",
    subjectLabel: subjectMap.get(s.subject_id) ?? "Subject",
  }));

  const results: EnrichedExamResult[] = (resultsRes.data ?? []).map((r) => ({
    ...r,
    examTitle: examMap.get(r.exam_id) ?? "Exam",
    subjectLabel: subjectMap.get(r.subject_id) ?? "Subject",
  }));

  return { configured: true, exams, schedules, results, subjects };
}
