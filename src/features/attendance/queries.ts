import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type AttendanceSessionRow =
  Database["public"]["Tables"]["attendance_sessions"]["Row"];
export type AttendanceRecordRow =
  Database["public"]["Tables"]["attendance_records"]["Row"];

export interface SubjectAttendanceSummary {
  subjectId: string;
  subjectLabel: string;
  attended: number;
  total: number;
  percentage: number;
}

export interface EnrichedAttendanceSession extends AttendanceSessionRow {
  subjectLabel: string;
  sectionLabel: string;
  recordCount: number;
}

export async function getAttendanceDashboardData(currentUserId: string): Promise<{
  configured: boolean;
  summaries: SubjectAttendanceSummary[];
  sessions: EnrichedAttendanceSession[];
  sections: { id: string; name: string }[];
  subjects: { id: string; code: string; name: string }[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      summaries: [],
      sessions: [],
      sections: [],
      subjects: [],
    };
  }

  const supabase = await createClient();
  const [sessionsRes, recordsRes, sectionsRes, subjectsRes] = await Promise.all([
    supabase
      .from("attendance_sessions")
      .select("*")
      .order("session_date", { ascending: false })
      .limit(100),
    supabase.from("attendance_records").select("*").limit(500),
    supabase.from("sections").select("id, name").order("name", { ascending: true }),
    supabase.from("subjects").select("id, code, name").order("code", { ascending: true }),
  ]);

  if (sessionsRes.error) {
    return {
      configured: true,
      summaries: [],
      sessions: [],
      sections: sectionsRes.data ?? [],
      subjects: subjectsRes.data ?? [],
      error: sessionsRes.error.message,
    };
  }

  const sections = sectionsRes.data ?? [];
  const subjects = subjectsRes.data ?? [];
  const rawSessions = sessionsRes.data ?? [];
  const rawRecords = recordsRes.data ?? [];

  const sectionMap = new Map(sections.map((s) => [s.id, s.name]));
  const subjectMap = new Map(subjects.map((s) => [s.id, `${s.code} · ${s.name}`]));
  const sessionSubjectMap = new Map(rawSessions.map((s) => [s.id, s.subject_id]));

  const countBySession = new Map<string, number>();
  const summaryAccum = new Map<string, { attended: number; total: number }>();

  for (const record of rawRecords) {
    countBySession.set(
      record.session_id,
      (countBySession.get(record.session_id) ?? 0) + 1,
    );

    if (record.student_id === currentUserId) {
      const subjectId = sessionSubjectMap.get(record.session_id);
      if (subjectId) {
        const entry = summaryAccum.get(subjectId) ?? { attended: 0, total: 0 };
        entry.total += 1;
        if (
          record.status === "present" ||
          record.status === "late" ||
          record.status === "excused"
        ) {
          entry.attended += 1;
        }
        summaryAccum.set(subjectId, entry);
      }
    }
  }

  const summaries: SubjectAttendanceSummary[] = Array.from(
    summaryAccum.entries(),
  ).map(([subjectId, stats]) => ({
    subjectId,
    subjectLabel: subjectMap.get(subjectId) ?? "Subject",
    attended: stats.attended,
    total: stats.total,
    percentage:
      stats.total > 0 ? Math.round((stats.attended / stats.total) * 100) : 0,
  }));

  const sessions: EnrichedAttendanceSession[] = rawSessions.map((s) => ({
    ...s,
    subjectLabel: subjectMap.get(s.subject_id) ?? "Subject",
    sectionLabel: sectionMap.get(s.section_id) ?? "Section",
    recordCount: countBySession.get(s.id) ?? 0,
  }));

  return { configured: true, summaries, sessions, sections, subjects };
}
