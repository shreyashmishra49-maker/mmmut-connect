import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type ResourceRow = Database["public"]["Tables"]["resources"]["Row"];
export type SubjectOption = Pick<
  Database["public"]["Tables"]["subjects"]["Row"],
  "id" | "code" | "name"
>;

export interface EnrichedResource extends ResourceRow {
  subjectLabel: string | null;
}

export async function listResources(resourceType?: string): Promise<{
  configured: boolean;
  items: EnrichedResource[];
  subjects: SubjectOption[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, items: [], subjects: [] };
  }

  const supabase = await createClient();
  let query = supabase
    .from("resources")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (
    resourceType &&
    ["notes", "syllabus", "pyq", "assignment", "lab_manual", "other"].includes(
      resourceType,
    )
  ) {
    query = query.eq("resource_type", resourceType as ResourceRow["resource_type"]);
  }

  const [resourcesRes, subjectsRes] = await Promise.all([
    query,
    supabase.from("subjects").select("id, code, name").order("code", { ascending: true }),
  ]);

  if (resourcesRes.error) {
    return {
      configured: true,
      items: [],
      subjects: subjectsRes.data ?? [],
      error: resourcesRes.error.message,
    };
  }

  const subjects = subjectsRes.data ?? [];
  const subjectMap = new Map(subjects.map((s) => [s.id, `${s.code} · ${s.name}`]));

  const items: EnrichedResource[] = (resourcesRes.data ?? []).map((item) => ({
    ...item,
    subjectLabel: item.subject_id ? (subjectMap.get(item.subject_id) ?? null) : null,
  }));

  return { configured: true, items, subjects };
}
