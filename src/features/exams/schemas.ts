import { z } from "zod";

export const EXAM_TYPES = [
  "minor",
  "major",
  "practical",
  "viva",
  "other",
] as const;

export type ExamType = (typeof EXAM_TYPES)[number];

export const EXAM_TYPE_LABELS: Record<ExamType, string> = {
  minor: "Minor Exam",
  major: "Major Exam",
  practical: "Practical",
  viva: "Viva",
  other: "Other",
};

export const createExamSchema = z.object({
  title: z.string().trim().min(3, "Title is required.").max(140),
  examType: z.enum(EXAM_TYPES),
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
});

export const saveResultSchema = z.object({
  examId: z.string().uuid("Select a valid exam."),
  subjectId: z.string().uuid("Select a valid subject."),
  studentId: z.string().uuid("Enter a valid student profile UUID."),
  marksObtained: z.coerce.number().finite().min(0, "Marks cannot be negative."),
  maxMarks: z.coerce.number().finite().positive("Max marks must be > 0."),
  grade: z.string().trim().max(10).optional().or(z.literal("")),
  remarks: z.string().trim().max(240).optional().or(z.literal("")),
});

export type ExamActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
