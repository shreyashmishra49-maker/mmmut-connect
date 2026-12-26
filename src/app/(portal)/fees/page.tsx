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
import { SampleFeeExplorer } from "@/features/fees/components/sample-fee-explorer";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";
import { FeatureBanner } from "@/components/layout/feature-banner";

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
      <div className="mx-auto my-12 max-w-2xl rounded-xl border border-[#e5e7eb] bg-white p-8 text-center">
        <Lock className="mx-auto h-7 w-7 text-[#647585]" aria-hidden="true" />
        <h1 className="mt-3 text-lg font-semibold text-[#102a43]">
          Access Restricted
        </h1>
        <p className="mt-2 text-sm text-[#4b5563]">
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
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-10 sm:px-10">
      <FeatureBanner
        imageSrc="/backdrops/campus-main.jpg"
        imageAlt="University Administrative Campus Building"
        eyebrow="Finance"
        icon={<Wallet className="h-5 w-5" aria-hidden="true" />}
        title="Fee Dashboard"
        description="Branch, year, and semester-wise academic, hostel/day-scholar, and activity fee breakdown with past payment history and private receipts."
      />

      {/* Interactive Branch × Year × Semester × Hosteller/Day Scholar Explorer */}
      <div className="rounded-[24px] border border-white/80 bg-white/88 p-5 shadow-md backdrop-blur-md sm:p-8">
        <SampleFeeExplorer />
      </div>

      {/* Live Supabase Official Fee Ledger Section */}
      <section className="space-y-6 rounded-[24px] border border-white/80 bg-white/88 p-6 shadow-md backdrop-blur-md sm:p-8">
        <div>
          <h2 className="text-xl font-bold text-[#102a43]">
            Official Fee Ledger &amp; Private Receipts (Supabase)
          </h2>
          <p className="text-xs text-[#647585]">
            Live authenticated ledger stored in integer paise with signed-URL
            receipts.
          </p>
        </div>

        {!supabaseReady ? (
          <SupabaseSetupBanner moduleName="Official Fee Ledger" />
        ) : !session ? (
          <SupabaseSetupBanner moduleName="Official Fee Ledger" requiresAuth />
        ) : null}

        {session ? (
          <div className="grid gap-4 sm:grid-cols-3">
            <article className="rounded-xl border border-[#e5e7eb] bg-white p-5">
              <p className="text-xs font-medium text-[#647585]">Total Billed</p>
              <p className="mt-1 text-2xl font-semibold text-[#102a43]">
                {formatPaiseToInr(totals.billedPaise)}
              </p>
            </article>
            <article className="rounded-xl border border-[#e5e7eb] bg-white p-5">
              <p className="text-xs font-medium text-[#647585]">Total Paid</p>
              <p className="mt-1 text-2xl font-semibold text-emerald-700">
                {formatPaiseToInr(totals.paidPaise)}
              </p>
            </article>
            <article className="rounded-xl border border-[#e5e7eb] bg-white p-5">
              <p className="text-xs font-medium text-[#647585]">Balance Due</p>
              <p className="mt-1 text-2xl font-semibold text-amber-700">
                {formatPaiseToInr(totals.duePaise)}
              </p>
            </article>
          </div>
        ) : null}

        {isAdmin ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <InvoiceForm />
            <PaymentForm invoices={invoiceOptions} />
          </div>
        ) : null}

        {error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
            Could not load official fee records: {error}
          </p>
        ) : null}

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[#102a43]">
            Official Invoices
          </h3>
          {invoices.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#c3cad0] bg-[#f8fafc] p-6 text-center text-sm text-[#647585]">
              No official fee invoices recorded yet.
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white">
              <ul className="divide-y divide-[#e5e7eb]">
                {invoices.map((inv) => (
                  <li
                    key={inv.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#102a43]">
                        {inv.title}
                      </p>
                      <p className="text-xs text-[#647585]">
                        {inv.due_date ? `Due ${inv.due_date}` : "No due date"}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-semibold text-[#102a43]">
                        {formatPaiseToInr(inv.amount_paise, inv.currency)}
                      </span>
                      <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11px] font-medium text-[#2563eb]">
                        {INVOICE_STATUS_LABELS[inv.status]}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-[#102a43]">
            Official Payment History &amp; Receipts
          </h3>
          {payments.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#c3cad0] bg-[#f8fafc] p-6 text-center text-sm text-[#647585]">
              No official payments recorded yet.
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white">
              <ul className="divide-y divide-[#e5e7eb]">
                {payments.map((pay) => (
                  <li
                    key={pay.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-4"
                  >
                    <div>
                      <p className="font-mono text-sm font-semibold text-emerald-700">
                        {formatPaiseToInr(pay.amount_paise)}
                      </p>
                      <p className="text-xs text-[#647585]">
                        {new Date(pay.paid_at).toLocaleDateString()}
                        {pay.payment_method ? ` · ${pay.payment_method}` : ""}
                        {pay.payment_reference ? ` · Ref ${pay.payment_reference}` : ""}
                      </p>
                    </div>
                    {pay.receipt_path ? (
                      <a
                        href={`/api/fees/receipts/${pay.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#2563eb] px-3 py-1.5 text-xs font-semibold text-[#2563eb] hover:bg-[#2563eb] hover:text-white"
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
        </div>
      </section>
    </div>
  );
}
