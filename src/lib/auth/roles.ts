/**
 * Authoritative application roles.
 * Always verify roles on the server and enforce access with Supabase RLS.
 * Never trust a role value supplied by the client.
 */
export const USER_ROLES = ["student", "faculty", "admin"] as const;

export type UserRole = (typeof USER_ROLES)[number];

export const ROLE_LABELS: Record<UserRole, string> = {
  student: "Student",
  faculty: "Faculty",
  admin: "Administrator",
};

export function isUserRole(value: unknown): value is UserRole {
  return (
    typeof value === "string" &&
    (USER_ROLES as readonly string[]).includes(value)
  );
}
