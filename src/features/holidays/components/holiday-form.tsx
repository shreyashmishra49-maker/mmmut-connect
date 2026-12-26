"use client";

import { useActionState } from "react";
import { createHolidayAction } from "@/features/holidays/actions";
import {
  HOLIDAY_CATEGORIES,
  HOLIDAY_CATEGORY_LABELS,
  type HolidayActionState,
} from "@/features/holidays/schemas";

const INITIAL: HolidayActionState = { status: "idle" };

export function HolidayForm() {
  const [state, action, pending] = useActionState(createHolidayAction, INITIAL);

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">Add Holiday</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="holiday-title"
            className="block text-xs font-medium text-slate-700"
          >
            Title
          </label>
          <input
            id="holiday-title"
            name="title"
            required
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="holiday-category"
            className="block text-xs font-medium text-slate-700"
          >
            Category
          </label>
          <select
            id="holiday-category"
            name="category"
            defaultValue="university"
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          >
            {HOLIDAY_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {HOLIDAY_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="holiday-start"
            className="block text-xs font-medium text-slate-700"
          >
            Start date
          </label>
          <input
            id="holiday-start"
            name="holidayDate"
            type="date"
            required
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="holiday-end"
            className="block text-xs font-medium text-slate-700"
          >
            End date (optional)
          </label>
          <input
            id="holiday-end"
            name="endDate"
            type="date"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="holiday-desc"
          className="block text-xs font-medium text-slate-700"
        >
          Description (optional)
        </label>
        <input
          id="holiday-desc"
          name="description"
          maxLength={500}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
        />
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
        {pending ? "Saving..." : "Add holiday"}
      </button>
    </form>
  );
}
