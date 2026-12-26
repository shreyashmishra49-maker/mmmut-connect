import { z } from "zod";

export const issueIdCardSchema = z.object({
  userId: z.string().uuid("Enter a valid user profile UUID."),
  cardNumber: z
    .string()
    .trim()
    .min(3, "Card number is required.")
    .max(60, "Card number is too long."),
  validFrom: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format."),
  validUntil: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.")
    .optional()
    .or(z.literal("")),
});

export type IdCardActionState = {
  status: "idle" | "error" | "success";
  message?: string;
  issuedTokenUrl?: string;
};
