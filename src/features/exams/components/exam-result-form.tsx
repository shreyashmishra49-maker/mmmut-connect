"use client";

import { useActionState } from "react";
import { saveExamResultAction } from "@/features/exams/actions";
import type { ExamActionState } from "@/features/exams/schemas";

const INITIAL: ExamActionState = { status: "idle" };

export function ExamResultForm({
  exams,
  subjects,
}: {
  exams: { id: string; title: string }[];
  subjects: { id: string; code: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(saveExamResultAction, INITIAL);
  const disabled = pending || exams.length === 0 || subjects.length === 0;

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Enter Student Marks
      </h2>

      {exams.length === 0 || subjects.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
          Add at least one exam and one subject before entering marks.
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="res-exam"
            className="block text-xs font-medium text-slate-700"
          >
            Exam
          </label>
          <select
            id="res-exam"
            name="examId"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          >
            {exams.map((exam) => (
              <option key={exam.id} value={exam.id}>
                {exam.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="res-subject-exam"
            className="block text-xs font-medium text-slate-700"
          >
            Subject
          </label>
          <select
            id="res-subject-exam"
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

        <div className="sm:col-span-2">
          <label
            htmlFor="res-student"
            className="block text-xs font-medium text-slate-700"
          >
            Student profile UUID
          </label>
          <input
            id="res-student"
            name="studentId"
            required
            disabled={disabled}
            placeholder="00000000-0000-0000-0000-000000000000"
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="res-marks"
            className="block text-xs font-medium text-slate-700"
          >
            Marks obtained
          </label>
          <input
            id="res-marks"
            name="marksObtained"
            type="number"
            min="0"
            step="0.01"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="res-max"
            className="block text-xs font-medium text-slate-700"
          >
            Max marks
          </label>
          <input
            id="res-max"
            name="maxMarks"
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
            htmlFor="res-grade"
            className="block text-xs font-medium text-slate-700"
          >
            Grade (optional)
          </label>
          <input
            id="res-grade"
            name="grade"
            maxLength={10}
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="res-remarks"
            className="block text-xs font-medium text-slate-700"
          >
            Remarks (optional)
          </label>
          <input
            id="res-remarks"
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
        {pending ? "Saving..." : "Save result"}
      </button>
    </form>
  );
}
