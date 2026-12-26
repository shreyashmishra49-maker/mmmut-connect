import { z } from "zod";

export const EVENT_SCOPES = ["personal", "branch", "campus"] as const;

export type EventScope = (typeof EVENT_SCOPES)[number];

export const createCalendarEventSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(140),
  description: z.string().trim().max(1000).optional().or(z.literal("")),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format."),
  startTime: z
    .string()
    .regex(/^\d{2}:\d{2}(:\d{2})?$/, "Invalid time.")
    .optional()
    .or(z.literal("")),
  endTime: z
    .string()
    .regex(/^\d{2}:\d{2}(:\d{2})?$/, "Invalid time.")
    .optional()
    .or(z.literal("")),
  scope: z.enum(EVENT_SCOPES).default("personal"),
});

export type CalendarActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
