import { z } from "zod";
import { USER_ROLES } from "@/lib/auth/roles";

export const updateUserRoleSchema = z.object({
  userId: z.string().uuid("Invalid user ID."),
  role: z.enum(USER_ROLES),
  isVerified: z.boolean(),
});

export const createBranchSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(2, "Branch code is required.")
    .max(20),
  name: z.string().trim().min(2, "Branch name is required.").max(120),
});

export const createTermSchema = z.object({
  name: z.string().trim().min(2, "Term name is required.").max(80),
  startsOn: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.")
    .optional()
    .or(z.literal("")),
  endsOn: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.")
    .optional()
    .or(z.literal("")),
  isCurrent: z.boolean().default(false),
});

export const createSectionSchema = z.object({
  branchId: z.string().uuid("Select a branch."),
  academicTermId: z.string().uuid("Select an academic term."),
  name: z.string().trim().min(1, "Section name is required.").max(40),
});

export const createSubjectSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .min(2, "Subject code is required.")
    .max(30),
  name: z.string().trim().min(2, "Subject name is required.").max(140),
  branchId: z.string().uuid().optional().or(z.literal("")),
  semesterNumber: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : v),
    z.coerce.number().int().min(1).max(12).optional(),
  ),
  credits: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : v),
    z.coerce.number().finite().min(0).max(20).optional(),
  ),
});

export type AdminActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
