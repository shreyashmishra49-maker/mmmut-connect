import { z } from "zod";

export const HOLIDAY_CATEGORIES = [
  "national",
  "university",
  "festival",
  "academic_break",
] as const;

export type HolidayCategory = (typeof HOLIDAY_CATEGORIES)[number];

export const HOLIDAY_CATEGORY_LABELS: Record<HolidayCategory, string> = {
  national: "National",
  university: "University",
  festival: "Festival",
  academic_break: "Academic Break",
};

export const createHolidaySchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(120),
  holidayDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format."),
  endDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.")
    .optional()
    .or(z.literal("")),
  category: z.enum(HOLIDAY_CATEGORIES),
  description: z.string().trim().max(500).optional().or(z.literal("")),
});

export type HolidayActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
