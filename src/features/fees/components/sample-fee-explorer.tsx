"use client";

import { useMemo, useState } from "react";
import { Building2, Bus, Download, Home, Info } from "lucide-react";
import {
  FEE_BRANCHES,
  buildSamplePaymentHistory,
  buildSemesterFeeBreakdown,
  formatInr,
  type FeeBranchCode,
  type ResidenceType,
} from "@/features/fees/sample-fee-data";

const YEARS = [1, 2, 3, 4] as const;

export function SampleFeeExplorer() {
  const [branchCode, setBranchCode] = useState<FeeBranchCode>("CSE");
  const [year, setYear] = useState<number>(1);
  const [semester, setSemester] = useState<number>(1);
  const [residence, setResidence] = useState<ResidenceType>("hosteller");
  const [includeBus, setIncludeBus] = useState<boolean>(false);

  const branch =
    FEE_BRANCHES.find((b) => b.code === branchCode) ?? FEE_BRANCHES[0];

  const semBreakdown = useMemo(
    () => buildSemesterFeeBreakdown(branchCode, semester, residence, includeBus),
    [branchCode, semester, residence, includeBus],
  );

  const yearSummary = useMemo(() => {
    const sOdd = year * 2 - 1;
    const sEven = year * 2;
    const oddTotal = buildSemesterFeeBreakdown(branchCode, sOdd, residence, includeBus).totalInr;
    const evenTotal = buildSemesterFeeBreakdown(branchCode, sEven, residence, includeBus).totalInr;
    return { sOdd, sEven, oddTotal, evenTotal, annualTotal: oddTotal + evenTotal };
  }, [branchCode, year, residence, includeBus]);

  const fullCourseTotals = useMemo(() => {
    return YEARS.map((y) => {
      const odd = buildSemesterFeeBreakdown(branchCode, y * 2 - 1, residence, includeBus).totalInr;
      const even = buildSemesterFeeBreakdown(branchCode, y * 2, residence, includeBus).totalInr;
      return { year: y, odd, even, total: odd + even };
    });
  }, [branchCode, residence, includeBus]);

  const paymentHistory = useMemo(
    () => buildSamplePaymentHistory(branchCode, residence, includeBus),
    [branchCode, residence, includeBus],
  );

  const sampleTotals = useMemo(() => {
    const paid = paymentHistory
      .filter((p) => p.status === "Paid" || p.status === "Partial")
      .reduce((sum, p) => sum + p.amountInr, 0);
    const pending = paymentHistory
      .filter((p) => p.status === "Pending")
      .reduce((sum, p) => sum + p.amountInr, 0);
    return { paid, pending };
  }, [paymentHistory]);

  const handleDownloadDemoReceipt = (receiptId: string, term: string, amount: number, paidOn: string, method: string) => {
    const text = [
      "MMMUT UniConnect — SAMPLE DEMO RECEIPT",
      "--------------------------------------",
      "NOTE: Fictional demo receipt for UI preview only (not an official receipt).",
      `Receipt ID: ${receiptId}`,
      `Branch: ${branch.name} (${branch.code})`,
      `Term: ${term}`,
      `Residence: ${residence === "hosteller" ? "Hosteller" : "Day Scholar"}`,
      `Amount: ${formatInr(amount)}`,
      `Date: ${paidOn}`,
      `Method: ${method}`,
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${receiptId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Honest Demo Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p>
          <strong>Illustrative Demo Fee Structure &amp; Sample History:</strong>{" "}
          The amounts, hostel/mess charges, and past payment entries below are
          generic template figures for preview purposes only — <strong>not</strong>{" "}
          official MMMUT fee schedules or real financial transactions.
        </p>
      </div>

      {/* Interactive Controls: Branch, Residence, Year, Semester */}
      <section className="space-y-5 rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
              Residence Type
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setResidence("hosteller")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  residence === "hosteller"
                    ? "bg-[#2563eb] text-white"
                    : "border border-[#c3cad0] bg-white text-[#102a43] hover:border-[#2563eb]"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                Hosteller
              </button>
              <button
                type="button"
                onClick={() => setResidence("day_scholar")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  residence === "day_scholar"
                    ? "bg-[#2563eb] text-white"
                    : "border border-[#c3cad0] bg-white text-[#102a43] hover:border-[#2563eb]"
                }`}
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                Day Scholar
              </button>
            </div>
          </div>

          {residence === "day_scholar" ? (
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c3cad0] bg-white px-4 py-2 text-xs font-medium text-[#102a43]">
              <input
                type="checkbox"
                checked={includeBus}
                onChange={(e) => setIncludeBus(e.target.checked)}
                className="rounded accent-[#2563eb]"
              />
              <Bus className="h-3.5 w-3.5 text-[#2563eb]" aria-hidden="true" />
              Include Optional Bus Pass
            </label>
          ) : null}
        </div>

        {/* Branch Selector */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Branch
          </p>
          <div className="flex flex-wrap gap-2">
            {FEE_BRANCHES.map((b) => (
              <button
                key={b.code}
                type="button"
                onClick={() => setBranchCode(b.code)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  branchCode === b.code
                    ? "bg-[#2563eb] text-white"
                    : "border border-[#c3cad0] bg-white text-[#102a43] hover:border-[#2563eb] hover:text-[#2563eb]"
                }`}
              >
                {b.code}
              </button>
            ))}
          </div>
        </div>

        {/* Year + Semester */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
              Year
            </p>
            <div className="flex flex-wrap gap-2">
              {YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => {
                    setYear(y);
                    setSemester(y * 2 - 1);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    year === y
                      ? "bg-[#2563eb] text-white"
                      : "border border-[#c3cad0] bg-white text-[#102a43] hover:border-[#2563eb]"
                  }`}
                >
                  Year {y}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
              Semester
            </p>
            <div className="flex flex-wrap gap-2">
              {[year * 2 - 1, year * 2].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSemester(s)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    semester === s
                      ? "bg-[#2563eb] text-white"
                      : "border border-[#c3cad0] bg-white text-[#102a43] hover:border-[#2563eb]"
                  }`}
                >
                  Semester {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 KPI Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Semester {semester} Fee
          </p>
          <p className="mt-1 text-2xl font-bold text-[#102a43]">
            {formatInr(semBreakdown.totalInr)}
          </p>
          <p className="mt-1 text-xs text-[#647585]">
            {branch.code} · {residence === "hosteller" ? "Hosteller" : "Day Scholar"}
          </p>
        </article>

        <article className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Year {year} Total
          </p>
          <p className="mt-1 text-2xl font-bold text-[#2563eb]">
            {formatInr(yearSummary.annualTotal)}
          </p>
          <p className="mt-1 text-xs text-[#647585]">
            Sem {yearSummary.sOdd} + Sem {yearSummary.sEven}
          </p>
        </article>

        <article className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Sample Total Paid
          </p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">
            {formatInr(sampleTotals.paid)}
          </p>
          <p className="mt-1 text-xs text-[#647585]">Demo payment history</p>
        </article>

        <article className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Sample Pending
          </p>
          <p className="mt-1 text-2xl font-bold text-amber-700">
            {formatInr(sampleTotals.pending)}
          </p>
          <p className="mt-1 text-xs text-[#647585]">Upcoming semester due</p>
        </article>
      </section>

      {/* Itemized Semester Fee Breakdown */}
      <section className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e7eb] bg-[#f8fafc] px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-[#102a43]">
              Itemized Fee Structure — {branch.name} (Year {year}, Sem {semester})
            </h2>
            <p className="text-xs text-[#647585]">
              {residence === "hosteller"
                ? "Includes academic, exam, hostel room, electricity, and adjustable mess advance."
                : includeBus
                  ? "Includes academic, exam, and optional campus bus pass."
                  : "Day Scholar — academic, exam, and student activity fees only."}
            </p>
          </div>
          <span className="rounded-full bg-[#eef4ff] px-3 py-1 font-mono text-xs font-bold text-[#2563eb]">
            Total: {formatInr(semBreakdown.totalInr)}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[580px] divide-y divide-[#f3f4f6] text-left text-xs">
            <thead className="bg-white text-[11px] font-semibold tracking-wider text-[#647585] uppercase">
              <tr>
                <th className="px-6 py-3">Fee Head</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Frequency</th>
                <th className="px-6 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f4f6]">
              {semBreakdown.items.map((item) => (
                <tr key={item.head} className="hover:bg-[#f8fafc]">
                  <td className="px-6 py-3.5 font-semibold text-[#102a43]">
                    {item.head}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-full bg-[#f3f4f6] px-2.5 py-0.5 text-[10px] font-semibold text-[#4b5563]">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-[#647585]">{item.frequency}</td>
                  <td className="px-6 py-3.5 text-right font-mono font-bold text-[#102a43]">
                    {formatInr(item.amountInr)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-[#e5e7eb] bg-[#f8fafc]">
              <tr>
                <td colSpan={3} className="px-6 py-3.5 text-sm font-bold text-[#102a43]">
                  Total Payable (Semester {semester})
                </td>
                <td className="px-6 py-3.5 text-right font-mono text-sm font-bold text-[#2563eb]">
                  {formatInr(semBreakdown.totalInr)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      {/* 4-Year Full B.Tech Summary */}
      <section className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <div className="border-b border-[#e5e7eb] bg-[#f8fafc] px-6 py-4">
          <h2 className="text-base font-bold text-[#102a43]">
            Year-wise 4-Year Summary ({branch.code} ·{" "}
            {residence === "hosteller" ? "Hosteller" : "Day Scholar"})
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] divide-y divide-[#f3f4f6] text-left text-xs">
            <thead className="bg-white text-[11px] font-semibold tracking-wider text-[#647585] uppercase">
              <tr>
                <th className="px-6 py-3">Academic Year</th>
                <th className="px-4 py-3 text-right">Odd Semester</th>
                <th className="px-4 py-3 text-right">Even Semester</th>
                <th className="px-6 py-3 text-right">Annual Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f4f6]">
              {fullCourseTotals.map((row) => (
                <tr key={row.year} className="hover:bg-[#f8fafc]">
                  <td className="px-6 py-3.5 font-bold text-[#102a43]">
                    Year {row.year} (Sem {row.year * 2 - 1} &amp; {row.year * 2})
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-[#4b5563]">
                    {formatInr(row.odd)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-[#4b5563]">
                    {formatInr(row.even)}
                  </td>
                  <td className="px-6 py-3.5 text-right font-mono font-bold text-[#102a43]">
                    {formatInr(row.total)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-[#e5e7eb] bg-[#f8fafc]">
              <tr>
                <td colSpan={3} className="px-6 py-3.5 text-sm font-bold text-[#102a43]">
                  Estimated 4-Year Total (Demo)
                </td>
                <td className="px-6 py-3.5 text-right font-mono text-sm font-bold text-[#2563eb]">
                  {formatInr(fullCourseTotals.reduce((s, r) => s + r.total, 0))}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      {/* Sample Past Payment History */}
      <section className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <div className="border-b border-[#e5e7eb] bg-[#f8fafc] px-6 py-4">
          <h2 className="text-base font-bold text-[#102a43]">
            Past Payment History (Sample Ledger)
          </h2>
          <p className="text-xs text-[#647585]">
            Fictional demo entries showing receipt tracking, partial payments,
            and pending dues.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] divide-y divide-[#f3f4f6] text-left text-xs">
            <thead className="bg-white text-[11px] font-semibold tracking-wider text-[#647585] uppercase">
              <tr>
                <th className="px-6 py-3">Receipt ID</th>
                <th className="px-4 py-3">Term</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Date / Due</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-6 py-3 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f4f6]">
              {paymentHistory.map((pay) => (
                <tr key={pay.receiptId} className="hover:bg-[#f8fafc]">
                  <td className="whitespace-nowrap px-6 py-3.5 font-mono font-semibold text-[#102a43]">
                    {pay.receiptId}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-medium text-[#102a43]">
                    {pay.term}
                  </td>
                  <td className="px-4 py-3.5 text-[#4b5563]">{pay.category}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-mono text-[11px] text-[#647585]">
                    {pay.paidOn}
                  </td>
                  <td className="px-4 py-3.5 text-[#4b5563]">{pay.method}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right font-mono font-bold text-[#102a43]">
                    {formatInr(pay.amountInr)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        pay.status === "Paid"
                          ? "bg-emerald-50 text-emerald-700"
                          : pay.status === "Partial"
                            ? "bg-[#dbeafe] text-[#2563eb]"
                            : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {pay.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-3.5 text-right">
                    {pay.status !== "Pending" ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadDemoReceipt(
                            pay.receiptId,
                            pay.term,
                            pay.amountInr,
                            pay.paidOn,
                            pay.method,
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[#2563eb] px-3 py-1 text-[11px] font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
                      >
                        <Download className="h-3 w-3" aria-hidden="true" />
                        Download
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#9ca3af]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
