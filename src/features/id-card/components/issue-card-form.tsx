"use client";

import { useActionState } from "react";
import { issueIdCardAction } from "@/features/id-card/actions";
import type { IdCardActionState } from "@/features/id-card/schemas";
import { IdCardQr } from "@/features/id-card/components/id-card-qr";

const INITIAL: IdCardActionState = { status: "idle" };

export function IssueCardForm() {
  const [state, action, pending] = useActionState(issueIdCardAction, INITIAL);

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Issue or Rotate Digital ID Card
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="id-user"
            className="block text-xs font-medium text-slate-700"
          >
            User profile UUID
          </label>
          <input
            id="id-user"
            name="userId"
            required
            placeholder="00000000-0000-0000-0000-000000000000"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="id-number"
            className="block text-xs font-medium text-slate-700"
          >
            Card number
          </label>
          <input
            id="id-number"
            name="cardNumber"
            required
            maxLength={60}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="id-from"
            className="block text-xs font-medium text-slate-700"
          >
            Valid from
          </label>
          <input
            id="id-from"
            name="validFrom"
            type="date"
            required
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="id-until"
            className="block text-xs font-medium text-slate-700"
          >
            Valid until (optional)
          </label>
          <input
            id="id-until"
            name="validUntil"
            type="date"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>
      </div>

      {state.message ? (
        <div
          role={state.status === "error" ? "alert" : "status"}
          className={`space-y-3 rounded-lg px-3 py-2.5 text-xs ${
            state.status === "error"
              ? "border border-red-200 bg-red-50 text-red-700"
              : "border border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          <p>{state.message}</p>
          {state.issuedTokenUrl ? (
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <IdCardQr value={state.issuedTokenUrl} label="One-time QR" />
              <code className="max-w-sm break-all rounded bg-white p-2 font-mono text-[10px] text-slate-700">
                {state.issuedTokenUrl}
              </code>
            </div>
          ) : null}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] disabled:bg-slate-400"
      >
        {pending ? "Issuing..." : "Issue / rotate card"}
      </button>
    </form>
  );
}
