"use client";

import { useActionState } from "react";
import { createTimetableSlotAction } from "@/features/timetable/actions";
import {
  DAYS_OF_WEEK,
  SLOT_TYPES,
  SLOT_TYPE_LABELS,
  type TimetableActionState,
} from "@/features/timetable/schemas";

const INITIAL: TimetableActionState = { status: "idle" };

export function TimetableSlotForm({
  sections,
  subjects,
}: {
  sections: { id: string; name: string }[];
  subjects: { id: string; code: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(
    createTimetableSlotAction,
    INITIAL,
  );

  const disabled = pending || sections.length === 0 || subjects.length === 0;

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Add Timetable Slot
      </h2>

      {sections.length === 0 || subjects.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
          Add at least one section and one subject in Supabase before creating
          timetable slots.
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="tt-section"
            className="block text-xs font-medium text-slate-700"
          >
            Section
          </label>
          <select
            id="tt-section"
            name="sectionId"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          >
            {sections.map((section) => (
              <option key={section.id} value={section.id}>
                {section.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="tt-subject"
            className="block text-xs font-medium text-slate-700"
          >
            Subject
          </label>
          <select
            id="tt-subject"
            name="subjectId"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          >
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.code} · {subject.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="tt-day"
            className="block text-xs font-medium text-slate-700"
          >
            Day
          </label>
          <select
            id="tt-day"
            name="dayOfWeek"
            defaultValue="1"
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          >
            {DAYS_OF_WEEK.map((day) => (
              <option key={day.value} value={day.value}>
                {day.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="tt-start"
            className="block text-xs font-medium text-slate-700"
          >
            Start time
          </label>
          <input
            id="tt-start"
            name="startTime"
            type="time"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="tt-end"
            className="block text-xs font-medium text-slate-700"
          >
            End time
          </label>
          <input
            id="tt-end"
            name="endTime"
            type="time"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="tt-type"
            className="block text-xs font-medium text-slate-700"
          >
            Type
          </label>
          <select
            id="tt-type"
            name="slotType"
            defaultValue="lecture"
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          >
            {SLOT_TYPES.map((type) => (
              <option key={type} value={type}>
                {SLOT_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="tt-room"
          className="block text-xs font-medium text-slate-700"
        >
          Room / Lab (optional)
        </label>
        <input
          id="tt-room"
          name="room"
          maxLength={60}
          disabled={disabled}
          className="mt-1 block w-full max-w-xs rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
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
        disabled={disabled}
        className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] disabled:bg-slate-300"
      >
        {pending ? "Saving..." : "Add slot"}
      </button>
    </form>
  );
}
