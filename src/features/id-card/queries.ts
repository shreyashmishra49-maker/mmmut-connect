import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type StudentIdCardRow =
  Database["public"]["Tables"]["student_id_cards"]["Row"];

export async function getIdCardViewData(
  userId: string,
  isAdmin: boolean,
): Promise<{
  configured: boolean;
  ownCard: StudentIdCardRow | null;
  allCards: StudentIdCardRow[];
  branchName: string | null;
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, ownCard: null, allCards: [], branchName: null };
  }

  const supabase = await createClient();
  const [ownRes, profileRes, allRes] = await Promise.all([
    supabase
      .from("student_id_cards")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("profiles")
      .select("branch_id")
      .eq("id", userId)
      .maybeSingle(),
    isAdmin
      ? supabase
          .from("student_id_cards")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(50)
      : Promise.resolve({ data: [], error: null }),
  ]);

  if (ownRes.error) {
    return {
      configured: true,
      ownCard: null,
      allCards: [],
      branchName: null,
      error: ownRes.error.message,
    };
  }

  let branchName: string | null = null;
  if (profileRes.data?.branch_id) {
    const { data: branch } = await supabase
      .from("branches")
      .select("name")
      .eq("id", profileRes.data.branch_id)
      .maybeSingle();
    branchName = branch?.name ?? null;
  }

  return {
    configured: true,
    ownCard: ownRes.data ?? null,
    allCards: allRes.data ?? [],
    branchName,
  };
}
