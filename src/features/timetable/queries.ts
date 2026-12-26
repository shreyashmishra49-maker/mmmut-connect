import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type TimetableSlotRow = Database["public"]["Tables"]["timetable_slots"]["Row"];
export type SectionRow = Database["public"]["Tables"]["sections"]["Row"];
export type SubjectRow = Database["public"]["Tables"]["subjects"]["Row"];

export interface EnrichedTimetableSlot extends TimetableSlotRow {
  subjectLabel: string;
  sectionLabel: string;
}

export async function listTimetableData(): Promise<{
  configured: boolean;
  slots: EnrichedTimetableSlot[];
  sections: SectionRow[];
  subjects: SubjectRow[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, slots: [], sections: [], subjects: [] };
  }

  const supabase = await createClient();
  const [slotsRes, sectionsRes, subjectsRes] = await Promise.all([
    supabase
      .from("timetable_slots")
      .select("*")
      .order("day_of_week", { ascending: true })
      .order("start_time", { ascending: true }),
    supabase.from("sections").select("*").order("name", { ascending: true }),
    supabase.from("subjects").select("*").order("code", { ascending: true }),
  ]);

  if (slotsRes.error) {
    return {
      configured: true,
      slots: [],
      sections: sectionsRes.data ?? [],
      subjects: subjectsRes.data ?? [],
      error: slotsRes.error.message,
    };
  }

  const sections = sectionsRes.data ?? [];
  const subjects = subjectsRes.data ?? [];
  const subjectMap = new Map(subjects.map((s) => [s.id, `${s.code} · ${s.name}`]));
  const sectionMap = new Map(sections.map((s) => [s.id, s.name]));

  const slots: EnrichedTimetableSlot[] = (slotsRes.data ?? []).map((slot) => ({
    ...slot,
    subjectLabel: subjectMap.get(slot.subject_id) ?? "Assigned Subject",
    sectionLabel: sectionMap.get(slot.section_id) ?? "Section",
  }));

  return { configured: true, slots, sections, subjects };
}
