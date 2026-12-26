import { z } from "zod";

export const NOTICE_CATEGORIES = [
  "general",
  "academic",
  "exam",
  "event",
  "urgent",
] as const;

export type NoticeCategory = (typeof NOTICE_CATEGORIES)[number];

export const NOTICE_CATEGORY_LABELS: Record<NoticeCategory, string> = {
  general: "General",
  academic: "Academic",
  exam: "Examination",
  event: "Event",
  urgent: "Urgent",
};

export const createNoticeSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(160),
  body: z.string().trim().min(5, "Body must be at least 5 characters.").max(5000),
  category: z.enum(NOTICE_CATEGORIES),
  isPinned: z.boolean().default(false),
});

export type NoticeActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
