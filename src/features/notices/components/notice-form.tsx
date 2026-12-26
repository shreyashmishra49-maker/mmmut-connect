"use client";

import { useActionState } from "react";
import { createNoticeAction } from "@/features/notices/actions";
import {
  NOTICE_CATEGORIES,
  NOTICE_CATEGORY_LABELS,
  type NoticeActionState,
} from "@/features/notices/schemas";

const INITIAL: NoticeActionState = { status: "idle" };

export function NoticeForm({ canPin }: { canPin: boolean }) {
  const [state, action, pending] = useActionState(createNoticeAction, INITIAL);

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">Publish a Notice</h2>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label
            htmlFor="notice-title"
            className="block text-xs font-medium text-slate-700"
          >
            Title
          </label>
          <input
            id="notice-title"
            name="title"
            required
            minLength={3}
            maxLength={160}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="notice-category"
            className="block text-xs font-medium text-slate-700"
          >
            Category
          </label>
          <select
            id="notice-category"
            name="category"
            defaultValue="general"
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
          >
            {NOTICE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {NOTICE_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="notice-body"
          className="block text-xs font-medium text-slate-700"
        >
          Message
        </label>
        <textarea
          id="notice-body"
          name="body"
          required
          minLength={5}
          rows={3}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
        />
      </div>

      {canPin ? (
        <label className="inline-flex items-center gap-2 text-xs text-slate-700">
          <input
            type="checkbox"
            name="isPinned"
            className="rounded border-slate-300"
          />
          Pin notice to top
        </label>
      ) : null}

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
        {pending ? "Publishing..." : "Publish notice"}
      </button>
    </form>
  );
}
