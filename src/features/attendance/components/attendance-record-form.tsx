"use client";

import { useActionState } from "react";
import { markAttendanceRecordAction } from "@/features/attendance/actions";
import {
  ATTENDANCE_STATUSES,
  ATTENDANCE_STATUS_LABELS,
  type AttendanceActionState,
} from "@/features/attendance/schemas";

const INITIAL: AttendanceActionState = { status: "idle" };

export function AttendanceRecordForm({
  sessions,
}: {
  sessions: { id: string; label: string }[];
}) {
  const [state, action, pending] = useActionState(
    markAttendanceRecordAction,
    INITIAL,
  );

  const disabled = pending || sessions.length === 0;

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Mark Student Attendance
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="rec-session"
            className="block text-xs font-medium text-slate-700"
          >
            Session
          </label>
          <select
            id="rec-session"
            name="sessionId"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          >
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="rec-status"
            className="block text-xs font-medium text-slate-700"
          >
            Status
          </label>
          <select
            id="rec-status"
            name="status"
            defaultValue="present"
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          >
            {ATTENDANCE_STATUSES.map((st) => (
              <option key={st} value={st}>
                {ATTENDANCE_STATUS_LABELS[st]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="rec-student"
            className="block text-xs font-medium text-slate-700"
          >
            Student profile UUID
          </label>
          <input
            id="rec-student"
            name="studentId"
            required
            disabled={disabled}
            placeholder="00000000-0000-0000-0000-000000000000"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="rec-remarks"
            className="block text-xs font-medium text-slate-700"
          >
            Remarks (optional)
          </label>
          <input
            id="rec-remarks"
            name="remarks"
            maxLength={240}
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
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
        {pending ? "Saving..." : "Save record"}
      </button>
    </form>
  );
}
