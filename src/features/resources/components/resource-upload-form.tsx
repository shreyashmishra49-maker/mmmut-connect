"use client";

import { useActionState } from "react";
import { uploadResourceAction } from "@/features/resources/actions";
import {
  RESOURCE_TYPES,
  RESOURCE_TYPE_LABELS,
  type ResourceActionState,
} from "@/features/resources/schemas";

const INITIAL: ResourceActionState = { status: "idle" };

export function ResourceUploadForm({
  subjects,
}: {
  subjects: { id: string; code: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(uploadResourceAction, INITIAL);

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Upload Academic Resource
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="res-title"
            className="block text-xs font-medium text-slate-700"
          >
            Title
          </label>
          <input
            id="res-title"
            name="title"
            required
            minLength={3}
            maxLength={160}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="res-type"
            className="block text-xs font-medium text-slate-700"
          >
            Resource type
          </label>
          <select
            id="res-type"
            name="resourceType"
            defaultValue="notes"
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          >
            {RESOURCE_TYPES.map((type) => (
              <option key={type} value={type}>
                {RESOURCE_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="res-subject"
            className="block text-xs font-medium text-slate-700"
          >
            Subject (optional)
          </label>
          <select
            id="res-subject"
            name="subjectId"
            defaultValue=""
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          >
            <option value="">General / Unassigned</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.code} · {subject.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="res-sem"
            className="block text-xs font-medium text-slate-700"
          >
            Semester (optional)
          </label>
          <input
            id="res-sem"
            name="semesterNumber"
            type="number"
            min={1}
            max={12}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="res-desc"
          className="block text-xs font-medium text-slate-700"
        >
          Description (optional)
        </label>
        <input
          id="res-desc"
          name="description"
          maxLength={1000}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="res-file"
          className="block text-xs font-medium text-slate-700"
        >
          File (PDF, DOC/DOCX, PPT/PPTX, TXT, PNG, JPEG · max 15 MB)
        </label>
        <input
          id="res-file"
          name="file"
          type="file"
          required
          accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.png,.jpg,.jpeg"
          className="mt-1 block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-slate-800 hover:file:bg-slate-200"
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
        {pending ? "Uploading..." : "Upload resource"}
      </button>
    </form>
  );
}
