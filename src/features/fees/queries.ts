import "server-only";

import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export type FeeInvoiceRow = Database["public"]["Tables"]["fee_invoices"]["Row"];
export type FeePaymentRow = Database["public"]["Tables"]["fee_payments"]["Row"];

export async function getFeeDashboardData(): Promise<{
  configured: boolean;
  invoices: FeeInvoiceRow[];
  payments: FeePaymentRow[];
  totals: {
    billedPaise: number;
    paidPaise: number;
    duePaise: number;
  };
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return {
      configured: false,
      invoices: [],
      payments: [],
      totals: { billedPaise: 0, paidPaise: 0, duePaise: 0 },
    };
  }

  const supabase = await createClient();
  const [invoicesRes, paymentsRes] = await Promise.all([
    supabase
      .from("fee_invoices")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("fee_payments")
      .select("*")
      .order("paid_at", { ascending: false })
      .limit(100),
  ]);

  if (invoicesRes.error) {
    return {
      configured: true,
      invoices: [],
      payments: [],
      totals: { billedPaise: 0, paidPaise: 0, duePaise: 0 },
      error: invoicesRes.error.message,
    };
  }

  const invoices = invoicesRes.data ?? [];
  const payments = paymentsRes.data ?? [];

  const billedPaise = invoices
    .filter((inv) => inv.status !== "waived")
    .reduce((sum, inv) => sum + inv.amount_paise, 0);
  const paidPaise = payments.reduce((sum, pay) => sum + pay.amount_paise, 0);
  const duePaise = Math.max(0, billedPaise - paidPaise);

  return {
    configured: true,
    invoices,
    payments,
    totals: { billedPaise, paidPaise, duePaise },
  };
}
