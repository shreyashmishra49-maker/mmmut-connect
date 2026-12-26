"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { isSupabaseConfigured } from "@/lib/env";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  ALLOWED_RECEIPT_MIME_TYPES,
  MAX_RECEIPT_FILE_BYTES,
  createInvoiceSchema,
  recordPaymentSchema,
  type FeeActionState,
} from "@/features/fees/schemas";

const RECEIPT_BUCKET = "fee-receipts";

function sanitizeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() ?? "receipt";
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 100);
  return cleaned.length > 0 ? cleaned : "receipt";
}

export async function createInvoiceAction(
  _prevState: FeeActionState,
  formData: FormData,
): Promise<FeeActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["admin"]);

  const parsed = createInvoiceSchema.safeParse({
    studentId: String(formData.get("studentId") ?? ""),
    title: String(formData.get("title") ?? ""),
    amountRupees: formData.get("amountRupees"),
    dueDate: String(formData.get("dueDate") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid invoice input.",
    };
  }

  const amountPaise = Math.round(parsed.data.amountRupees * 100);

  const supabase = await createClient();
  const { error } = await supabase.from("fee_invoices").insert({
    student_id: parsed.data.studentId,
    title: parsed.data.title,
    amount_paise: amountPaise,
    due_date: parsed.data.dueDate || null,
    status: "pending",
    created_by: session.userId,
  });

  if (error) {
    return { status: "error", message: "Failed to create invoice." };
  }

  revalidatePath("/fees");
  return { status: "success", message: "Invoice created." };
}

export async function recordPaymentAction(
  _prevState: FeeActionState,
  formData: FormData,
): Promise<FeeActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["admin"]);

  const parsed = recordPaymentSchema.safeParse({
    invoiceId: String(formData.get("invoiceId") ?? ""),
    amountRupees: formData.get("amountRupees"),
    paymentReference: String(formData.get("paymentReference") ?? ""),
    paymentMethod: String(formData.get("paymentMethod") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid payment details.",
    };
  }

  const supabase = await createClient();
  const { data: invoice } = await supabase
    .from("fee_invoices")
    .select("id, student_id, amount_paise")
    .eq("id", parsed.data.invoiceId)
    .maybeSingle();

  if (!invoice) {
    return { status: "error", message: "Invoice not found." };
  }

  let receiptPath: string | null = null;
  const receiptFile = formData.get("receipt");
  if (receiptFile instanceof File && receiptFile.size > 0) {
    if (receiptFile.size > MAX_RECEIPT_FILE_BYTES) {
      return { status: "error", message: "Receipt exceeds the 10 MB limit." };
    }
    if (
      receiptFile.type &&
      !(ALLOWED_RECEIPT_MIME_TYPES as readonly string[]).includes(receiptFile.type)
    ) {
      return {
        status: "error",
        message: "Receipt must be a PDF, PNG, or JPEG file.",
      };
    }

    const safeName = sanitizeFilename(receiptFile.name);
    receiptPath = `${invoice.student_id}/${randomUUID()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from(RECEIPT_BUCKET)
      .upload(receiptPath, receiptFile, {
        contentType: receiptFile.type || "application/octet-stream",
        upsert: false,
      });

    if (uploadError) {
      return {
        status: "error",
        message: "Failed to upload receipt. Verify migration 0004 is applied.",
      };
    }
  }

  const amountPaise = Math.round(parsed.data.amountRupees * 100);
  const { error: paymentError } = await supabase.from("fee_payments").insert({
    invoice_id: invoice.id,
    student_id: invoice.student_id,
    amount_paise: amountPaise,
    payment_reference: parsed.data.paymentReference || null,
    payment_method: parsed.data.paymentMethod || null,
    receipt_path: receiptPath,
    recorded_by: session.userId,
  });

  if (paymentError) {
    if (receiptPath) {
      await supabase.storage.from(RECEIPT_BUCKET).remove([receiptPath]);
    }
    return { status: "error", message: "Failed to record payment." };
  }

  // Recompute invoice status from total recorded payments.
  const { data: invoicePayments } = await supabase
    .from("fee_payments")
    .select("amount_paise")
    .eq("invoice_id", invoice.id);

  const totalPaid = (invoicePayments ?? []).reduce(
    (sum, p) => sum + p.amount_paise,
    0,
  );
  const nextStatus =
    totalPaid >= invoice.amount_paise
      ? "paid"
      : totalPaid > 0
        ? "partial"
        : "pending";

  await supabase
    .from("fee_invoices")
    .update({ status: nextStatus })
    .eq("id", invoice.id);

  revalidatePath("/fees");
  return { status: "success", message: "Payment recorded." };
}
