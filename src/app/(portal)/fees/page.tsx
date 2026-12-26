import { Download, Lock, Wallet } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { getFeeDashboardData } from "@/features/fees/queries";
import {
  INVOICE_STATUS_LABELS,
  formatPaiseToInr,
} from "@/features/fees/schemas";
import { InvoiceForm } from "@/features/fees/components/invoice-form";
import { PaymentForm } from "@/features/fees/components/payment-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";

export const metadata = {
  title: "Fee Dashboard",
};

export const dynamic = "force-dynamic";

export default async function FeesPage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const isFaculty = session?.role === "faculty";
  const isAdmin = session?.role === "admin";

  if (isFaculty) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 text-center">
        <Lock className="mx-auto h-7 w-7 text-slate-600" aria-hidden="true" />
        <h1 className="mt-3 text-lg font-semibold text-slate-900">
          Access Restricted
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Student fee records are strictly accessible only to the owning student
          and authorized administrators.
        </p>
      </div>
    );
  }

  const { invoices, payments, totals, error } = session
    ? await getFeeDashboardData()
    : {
        invoices: [],
        payments: [],
        totals: { billedPaise: 0, paidPaise: 0, duePaise: 0 },
        error: undefined,
      };

  const invoiceOptions = invoices.map((inv) => ({
    id: inv.id,
    label: `${inv.title} · ${formatPaiseToInr(inv.amount_paise, inv.currency)} (${INVOICE_STATUS_LABELS[inv.status]})`,
  }));

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef4ff] text-[#2563eb]">
          <Wallet className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Fee Dashboard
          </h1>
          <p className="text-xs text-slate-500">
            Private ledger and signed receipt downloads. Amounts are stored in
            integer paise to prevent rounding drift.
          </p>
        </div>
      </header>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Fee Dashboard" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Fee Dashboard" requiresAuth />
      ) : null}

      {session ? (
        <section className="grid gap-4 sm:grid-cols-3">
          <article className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Billed</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">
              {formatPaiseToInr(totals.billedPaise)}
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Paid</p>
            <p className="mt-1 text-2xl font-semibold text-emerald-700">
              {formatPaiseToInr(totals.paidPaise)}
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Balance Due</p>
            <p className="mt-1 text-2xl font-semibold text-amber-700">
              {formatPaiseToInr(totals.duePaise)}
            </p>
          </article>
        </section>
      ) : null}

      {isAdmin ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <InvoiceForm />
          <PaymentForm invoices={invoiceOptions} />
        </div>
      ) : null}

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load fee records: {error}
        </p>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">Invoices</h2>
        {invoices.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No fee invoices recorded yet.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <ul className="divide-y divide-slate-200">
              {invoices.map((inv) => (
                <li
                  key={inv.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {inv.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {inv.due_date ? `Due ${inv.due_date}` : "No due date"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-slate-900">
                      {formatPaiseToInr(inv.amount_paise, inv.currency)}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                      {INVOICE_STATUS_LABELS[inv.status]}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Payment History &amp; Receipts
        </h2>
        {payments.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No payments recorded yet.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <ul className="divide-y divide-slate-200">
              {payments.map((pay) => (
                <li
                  key={pay.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <p className="font-mono text-sm font-semibold text-emerald-700">
                      {formatPaiseToInr(pay.amount_paise)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(pay.paid_at).toLocaleDateString()}
                      {pay.payment_method ? ` · ${pay.payment_method}` : ""}
                      {pay.payment_reference ? ` · Ref ${pay.payment_reference}` : ""}
                    </p>
                  </div>
                  {pay.receipt_path ? (
                    <a
                      href={`/api/fees/receipts/${pay.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Receipt
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
