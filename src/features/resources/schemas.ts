import { z } from "zod";

export const RESOURCE_TYPES = [
  "notes",
  "syllabus",
  "pyq",
  "assignment",
  "lab_manual",
  "other",
] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  notes: "Notes",
  syllabus: "Syllabus",
  pyq: "Previous Year Papers",
  assignment: "Assignment",
  lab_manual: "Lab Manual",
  other: "Other",
};

export const MAX_RESOURCE_FILE_BYTES = 15 * 1024 * 1024; // 15 MB

export const ALLOWED_RESOURCE_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/plain",
  "image/png",
  "image/jpeg",
] as const;

export const uploadResourceSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(160),
  description: z.string().trim().max(1000).optional().or(z.literal("")),
  resourceType: z.enum(RESOURCE_TYPES),
  subjectId: z.string().uuid().optional().or(z.literal("")),
  semesterNumber: z.preprocess(
    (val) => (val === "" || val === null || val === undefined ? undefined : val),
    z.coerce.number().int().min(1).max(12).optional(),
  ),
});

export type ResourceActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
