import { z } from "zod";

export const DAYS_OF_WEEK = [
  { value: 1, label: "Monday" },
  { value: 2, label: "Tuesday" },
  { value: 3, label: "Wednesday" },
  { value: 4, label: "Thursday" },
  { value: 5, label: "Friday" },
  { value: 6, label: "Saturday" },
  { value: 7, label: "Sunday" },
] as const;

export const SLOT_TYPES = ["lecture", "lab", "tutorial", "other"] as const;

export const SLOT_TYPE_LABELS: Record<(typeof SLOT_TYPES)[number], string> = {
  lecture: "Lecture",
  lab: "Lab",
  tutorial: "Tutorial",
  other: "Other",
};

export const createTimetableSlotSchema = z.object({
  sectionId: z.string().uuid("Select a valid section."),
  subjectId: z.string().uuid("Select a valid subject."),
  dayOfWeek: z.coerce.number().int().min(1).max(7),
  startTime: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, "Enter a valid start time."),
  endTime: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, "Enter a valid end time."),
  room: z.string().trim().max(60).optional().or(z.literal("")),
  slotType: z.enum(SLOT_TYPES),
});

export type TimetableActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
