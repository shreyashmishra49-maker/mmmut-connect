import "server-only";

import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/lib/auth/roles";
import type { Database } from "@/types/database";

export type UserProfile = Database["public"]["Tables"]["profiles"]["Row"];

export interface SessionContext {
  userId: string;
  email: string;
  profile: UserProfile | null;
  role: UserRole;
}

/**
 * Resolves the authenticated user and authoritative profile role from Supabase.
 * Returns null if Supabase is not configured or no valid session exists.
 */
export async function getCurrentSession(): Promise<SessionContext | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  const role: UserRole = profile?.role ?? "student";

  return {
    userId: user.id,
    email: user.email ?? "",
    profile: profile ?? null,
    role,
  };
}

/**
 * Enforces an authenticated session in Server Components or Server Actions.
 */
export async function requireAuth(): Promise<SessionContext> {
  const session = await getCurrentSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}

/**
 * Enforces membership in one of the allowed authoritative roles.
 */
export async function requireRole(
  allowedRoles: readonly UserRole[],
): Promise<SessionContext> {
  const session = await requireAuth();
  if (!allowedRoles.includes(session.role)) {
    redirect("/dashboard");
  }
  return session;
}
