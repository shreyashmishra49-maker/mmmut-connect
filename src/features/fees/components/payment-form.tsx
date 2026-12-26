"use client";

import { useActionState } from "react";
import { recordPaymentAction } from "@/features/fees/actions";
import type { FeeActionState } from "@/features/fees/schemas";

const INITIAL: FeeActionState = { status: "idle" };

export function PaymentForm({
  invoices,
}: {
  invoices: { id: string; label: string }[];
}) {
  const [state, action, pending] = useActionState(recordPaymentAction, INITIAL);
  const disabled = pending || invoices.length === 0;

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">Record Payment</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="pay-invoice"
            className="block text-xs font-medium text-slate-700"
          >
            Invoice
          </label>
          <select
            id="pay-invoice"
            name="invoiceId"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          >
            {invoices.map((inv) => (
              <option key={inv.id} value={inv.id}>
                {inv.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="pay-amount"
            className="block text-xs font-medium text-slate-700"
          >
            Amount paid (INR)
          </label>
          <input
            id="pay-amount"
            name="amountRupees"
            type="number"
            min="0.01"
            step="0.01"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="pay-method"
            className="block text-xs font-medium text-slate-700"
          >
            Payment method (optional)
          </label>
          <input
            id="pay-method"
            name="paymentMethod"
            maxLength={60}
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="pay-ref"
            className="block text-xs font-medium text-slate-700"
          >
            Reference / txn ID (optional)
          </label>
          <input
            id="pay-ref"
            name="paymentReference"
            maxLength={120}
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="pay-receipt"
            className="block text-xs font-medium text-slate-700"
          >
            Receipt (PDF/PNG/JPEG · optional)
          </label>
          <input
            id="pay-receipt"
            name="receipt"
            type="file"
            disabled={disabled}
            accept=".pdf,.png,.jpg,.jpeg"
            className="mt-1 block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-xs file:font-medium"
          />
        </div>
      </div>

      {state.message ? (
        <p
          role={state.status === "error" ? "alert" : "status"}
          className={`rounded-lg px-3 py-2 text-xs ${
            state.status === "error"
              ? "border border-red-200 bg-red-50 text-red-700"
              : "border border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={disabled}
        className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] disabled:bg-slate-300"
      >
        {pending ? "Recording..." : "Record payment"}
      </button>
    </form>
  );
}
