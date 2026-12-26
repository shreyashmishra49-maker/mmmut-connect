import { z } from "zod";

export const ATTENDANCE_STATUSES = [
  "present",
  "absent",
  "late",
  "excused",
] as const;

export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];

export const ATTENDANCE_STATUS_LABELS: Record<AttendanceStatus, string> = {
  present: "Present",
  absent: "Absent",
  late: "Late",
  excused: "Excused",
};

export const MIN_ATTENDANCE_THRESHOLD = 75;

export const createSessionSchema = z.object({
  subjectId: z.string().uuid("Select a valid subject."),
  sectionId: z.string().uuid("Select a valid section."),
  sessionDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format."),
  startTime: z
    .string()
    .regex(/^\d{2}:\d{2}(:\d{2})?$/, "Invalid time.")
    .optional()
    .or(z.literal("")),
  topic: z.string().trim().max(160).optional().or(z.literal("")),
});

export const markRecordSchema = z.object({
  sessionId: z.string().uuid("Select a valid session."),
  studentId: z.string().uuid("Enter a valid student profile UUID."),
  status: z.enum(ATTENDANCE_STATUSES),
  remarks: z.string().trim().max(240).optional().or(z.literal("")),
});

export type AttendanceActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
