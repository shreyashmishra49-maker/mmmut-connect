import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];
export type BranchRow = Database["public"]["Tables"]["branches"]["Row"];
export type TermRow = Database["public"]["Tables"]["academic_terms"]["Row"];
export type SectionRow = Database["public"]["Tables"]["sections"]["Row"];
export type SubjectRow = Database["public"]["Tables"]["subjects"]["Row"];
export type AuditLogRow = Database["public"]["Tables"]["audit_logs"]["Row"];

export async function listAllProfiles(): Promise<{
  configured: boolean;
  items: ProfileRow[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, items: [] };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    return { configured: true, items: [], error: error.message };
  }

  return { configured: true, items: data ?? [] };
}

export async function getAcademicsOverview(): Promise<{
  configured: boolean;
  branches: BranchRow[];
  terms: TermRow[];
  sections: SectionRow[];
  subjects: SubjectRow[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      branches: [],
      terms: [],
      sections: [],
      subjects: [],
    };
  }

  const supabase = await createClient();
  const [branchesRes, termsRes, sectionsRes, subjectsRes] = await Promise.all([
    supabase.from("branches").select("*").order("code", { ascending: true }),
    supabase
      .from("academic_terms")
      .select("*")
      .order("is_current", { ascending: false })
      .order("name", { ascending: true }),
    supabase.from("sections").select("*").order("name", { ascending: true }),
    supabase.from("subjects").select("*").order("code", { ascending: true }),
  ]);

  if (branchesRes.error) {
    return {
      configured: true,
      branches: [],
      terms: [],
      sections: [],
      subjects: [],
      error: branchesRes.error.message,
    };
  }

  return {
    configured: true,
    branches: branchesRes.data ?? [],
    terms: termsRes.data ?? [],
    sections: sectionsRes.data ?? [],
    subjects: subjectsRes.data ?? [],
  };
}

export async function listAuditLogs(): Promise<{
  configured: boolean;
  items: AuditLogRow[];
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, items: [] };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("audit_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return { configured: true, items: [], error: error.message };
  }

  return { configured: true, items: data ?? [] };
}
