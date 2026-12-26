"use client";

import { useActionState } from "react";
import { createClubAction } from "@/features/clubs/actions";
import {
  CLUB_CATEGORIES,
  CLUB_CATEGORY_LABELS,
  type ClubActionState,
} from "@/features/clubs/schemas";

const INITIAL: ClubActionState = { status: "idle" };

export function ClubForm() {
  const [state, action, pending] = useActionState(createClubAction, INITIAL);

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">Register Club</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="club-name"
            className="block text-xs font-medium text-slate-700"
          >
            Club name
          </label>
          <input
            id="club-name"
            name="name"
            required
            maxLength={120}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="club-cat"
            className="block text-xs font-medium text-slate-700"
          >
            Category
          </label>
          <select
            id="club-cat"
            name="category"
            defaultValue="technical"
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {CLUB_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {CLUB_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="club-desc"
          className="block text-xs font-medium text-slate-700"
        >
          Description (optional)
        </label>
        <input
          id="club-desc"
          name="description"
          maxLength={1000}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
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
        {pending ? "Saving..." : "Add club"}
      </button>
    </form>
  );
}
