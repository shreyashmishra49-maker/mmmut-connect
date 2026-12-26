import { z } from "zod";

export const CLUB_CATEGORIES = [
  "technical",
  "cultural",
  "sports",
  "literary",
  "social",
  "other",
] as const;

export type ClubCategory = (typeof CLUB_CATEGORIES)[number];

export const CLUB_CATEGORY_LABELS: Record<ClubCategory, string> = {
  technical: "Technical",
  cultural: "Cultural",
  sports: "Sports",
  literary: "Literary",
  social: "Social",
  other: "Other",
};

export const createClubSchema = z.object({
  name: z.string().trim().min(2, "Club name is required.").max(120),
  category: z.enum(CLUB_CATEGORIES),
  description: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const createClubEventSchema = z.object({
  clubId: z.string().uuid("Select a valid club."),
  title: z.string().trim().min(3, "Event title is required.").max(140),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format."),
  venue: z.string().trim().max(120).optional().or(z.literal("")),
  isPublished: z.boolean().default(false),
});

export type ClubActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
