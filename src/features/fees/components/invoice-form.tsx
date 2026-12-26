"use client";

import { useActionState } from "react";
import { createInvoiceAction } from "@/features/fees/actions";
import type { FeeActionState } from "@/features/fees/schemas";

const INITIAL: FeeActionState = { status: "idle" };

export function InvoiceForm() {
  const [state, action, pending] = useActionState(createInvoiceAction, INITIAL);

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">Create Invoice</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inv-student"
            className="block text-xs font-medium text-slate-700"
          >
            Student profile UUID
          </label>
          <input
            id="inv-student"
            name="studentId"
            required
            placeholder="00000000-0000-0000-0000-000000000000"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
          />
        </div>

        <div>
          <label
            htmlFor="inv-title"
            className="block text-xs font-medium text-slate-700"
          >
            Fee head / title
          </label>
          <input
            id="inv-title"
            name="title"
            required
            maxLength={140}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="inv-amount"
            className="block text-xs font-medium text-slate-700"
          >
            Amount (INR)
          </label>
          <input
            id="inv-amount"
            name="amountRupees"
            type="number"
            min="0.01"
            step="0.01"
            required
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="inv-due"
            className="block text-xs font-medium text-slate-700"
          >
            Due date (optional)
          </label>
          <input
            id="inv-due"
            name="dueDate"
            type="date"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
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
        disabled={pending}
        className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] disabled:bg-slate-400"
      >
        {pending ? "Creating..." : "Create invoice"}
      </button>
    </form>
  );
}
