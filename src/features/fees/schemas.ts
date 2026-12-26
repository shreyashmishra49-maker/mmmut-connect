import { z } from "zod";

export const INVOICE_STATUSES = [
  "pending",
  "partial",
  "paid",
  "waived",
  "overdue",
] as const;

export type InvoiceStatus = (typeof INVOICE_STATUSES)[number];

export const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
  pending: "Pending",
  partial: "Partial",
  paid: "Paid",
  waived: "Waived",
  overdue: "Overdue",
};

export const MAX_RECEIPT_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_RECEIPT_MIME_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
] as const;

export const createInvoiceSchema = z.object({
  studentId: z.string().uuid("Enter a valid student profile UUID."),
  title: z.string().trim().min(3, "Title is required.").max(140),
  amountRupees: z.coerce
    .number()
    .finite()
    .positive("Amount must be greater than zero.")
    .max(10_000_000, "Amount exceeds allowed limit."),
  dueDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.")
    .optional()
    .or(z.literal("")),
});

export const recordPaymentSchema = z.object({
  invoiceId: z.string().uuid("Select a valid invoice."),
  amountRupees: z.coerce
    .number()
    .finite()
    .positive("Amount must be greater than zero.")
    .max(10_000_000, "Amount exceeds allowed limit."),
  paymentReference: z.string().trim().max(120).optional().or(z.literal("")),
  paymentMethod: z.string().trim().max(60).optional().or(z.literal("")),
});

export function formatPaiseToInr(paise: number, currency = "INR"): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(paise / 100);
}

export type FeeActionState = {
  status: "idle" | "error" | "success";
  message?: string;
};
