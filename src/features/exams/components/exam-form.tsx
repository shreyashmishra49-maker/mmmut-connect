"use client";

import { useActionState } from "react";
import { createExamAction } from "@/features/exams/actions";
import {
  EXAM_TYPES,
  EXAM_TYPE_LABELS,
  type ExamActionState,
} from "@/features/exams/schemas";

const INITIAL: ExamActionState = { status: "idle" };

export function ExamForm() {
  const [state, action, pending] = useActionState(createExamAction, INITIAL);

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">Create Exam</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="exam-title"
            className="block text-xs font-medium text-slate-700"
          >
            Title
          </label>
          <input
            id="exam-title"
            name="title"
            required
            maxLength={140}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="exam-type"
            className="block text-xs font-medium text-slate-700"
          >
            Type
          </label>
          <select
            id="exam-type"
            name="examType"
            defaultValue="major"
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {EXAM_TYPES.map((type) => (
              <option key={type} value={type}>
                {EXAM_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="exam-start"
            className="block text-xs font-medium text-slate-700"
          >
            Starts on (optional)
          </label>
          <input
            id="exam-start"
            name="startsOn"
            type="date"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="exam-end"
            className="block text-xs font-medium text-slate-700"
          >
            Ends on (optional)
          </label>
          <input
            id="exam-end"
            name="endsOn"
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
        {pending ? "Creating..." : "Create exam"}
      </button>
    </form>
  );
}
