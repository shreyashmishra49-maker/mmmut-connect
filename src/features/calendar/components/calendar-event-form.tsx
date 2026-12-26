"use client";

import { useActionState } from "react";
import { createCalendarEventAction } from "@/features/calendar/actions";
import type { CalendarActionState } from "@/features/calendar/schemas";

const INITIAL: CalendarActionState = { status: "idle" };

export function CalendarEventForm({
  canCreateCampus,
  canCreateBranch,
}: {
  canCreateCampus: boolean;
  canCreateBranch: boolean;
}) {
  const [state, action, pending] = useActionState(
    createCalendarEventAction,
    INITIAL,
  );

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Add Calendar Event
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cal-title"
            className="block text-xs font-medium text-slate-700"
          >
            Title
          </label>
          <input
            id="cal-title"
            name="title"
            required
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="cal-date"
            className="block text-xs font-medium text-slate-700"
          >
            Date
          </label>
          <input
            id="cal-date"
            name="eventDate"
            type="date"
            required
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="cal-start"
            className="block text-xs font-medium text-slate-700"
          >
            Start time (optional)
          </label>
          <input
            id="cal-start"
            name="startTime"
            type="time"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="cal-end"
            className="block text-xs font-medium text-slate-700"
          >
            End time (optional)
          </label>
          <input
            id="cal-end"
            name="endTime"
            type="time"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cal-scope"
            className="block text-xs font-medium text-slate-700"
          >
            Visibility
          </label>
          <select
            id="cal-scope"
            name="scope"
            defaultValue="personal"
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          >
            <option value="personal">Personal</option>
            {canCreateBranch ? <option value="branch">Branch</option> : null}
            {canCreateCampus ? <option value="campus">Campus-wide</option> : null}
          </select>
        </div>

        <div>
          <label
            htmlFor="cal-desc"
            className="block text-xs font-medium text-slate-700"
          >
            Notes (optional)
          </label>
          <input
            id="cal-desc"
            name="description"
            maxLength={1000}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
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
        {pending ? "Saving..." : "Add event"}
      </button>
    </form>
  );
}
