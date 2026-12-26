"use client";

import { useActionState } from "react";
import { createAttendanceSessionAction } from "@/features/attendance/actions";
import type { AttendanceActionState } from "@/features/attendance/schemas";

const INITIAL: AttendanceActionState = { status: "idle" };

export function AttendanceSessionForm({
  sections,
  subjects,
}: {
  sections: { id: string; name: string }[];
  subjects: { id: string; code: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(
    createAttendanceSessionAction,
    INITIAL,
  );

  const disabled = pending || sections.length === 0 || subjects.length === 0;

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Create Attendance Session
      </h2>

      {sections.length === 0 || subjects.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
          Add at least one section and one subject in Supabase before creating
          sessions.
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="att-subject"
            className="block text-xs font-medium text-slate-700"
          >
            Subject
          </label>
          <select
            id="att-subject"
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
            htmlFor="att-section"
            className="block text-xs font-medium text-slate-700"
          >
            Section
          </label>
          <select
            id="att-section"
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
            htmlFor="att-date"
            className="block text-xs font-medium text-slate-700"
          >
            Session date
          </label>
          <input
            id="att-date"
            name="sessionDate"
            type="date"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="att-time"
            className="block text-xs font-medium text-slate-700"
          >
            Start time (optional)
          </label>
          <input
            id="att-time"
            name="startTime"
            type="time"
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="att-topic"
          className="block text-xs font-medium text-slate-700"
        >
          Topic (optional)
        </label>
        <input
          id="att-topic"
          name="topic"
          maxLength={160}
          disabled={disabled}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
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
        {pending ? "Creating..." : "Create session"}
      </button>
    </form>
  );
}
