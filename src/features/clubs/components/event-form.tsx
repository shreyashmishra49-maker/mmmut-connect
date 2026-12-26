"use client";

import { useActionState } from "react";
import { createClubEventAction } from "@/features/clubs/actions";
import type { ClubActionState } from "@/features/clubs/schemas";

const INITIAL: ClubActionState = { status: "idle" };

export function ClubEventForm({
  clubs,
  canPublish,
}: {
  clubs: { id: string; name: string }[];
  canPublish: boolean;
}) {
  const [state, action, pending] = useActionState(
    createClubEventAction,
    INITIAL,
  );
  const disabled = pending || clubs.length === 0;

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Create Club Event
      </h2>

      {clubs.length === 0 ? (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
          Add at least one club before creating events.
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="ev-club"
            className="block text-xs font-medium text-slate-700"
          >
            Club
          </label>
          <select
            id="ev-club"
            name="clubId"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
          >
            {clubs.map((club) => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="ev-title"
            className="block text-xs font-medium text-slate-700"
          >
            Event title
          </label>
          <input
            id="ev-title"
            name="title"
            required
            disabled={disabled}
            maxLength={140}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="ev-date"
            className="block text-xs font-medium text-slate-700"
          >
            Date
          </label>
          <input
            id="ev-date"
            name="eventDate"
            type="date"
            required
            disabled={disabled}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="ev-venue"
            className="block text-xs font-medium text-slate-700"
          >
            Venue (optional)
          </label>
          <input
            id="ev-venue"
            name="venue"
            disabled={disabled}
            maxLength={120}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="ev-desc"
          className="block text-xs font-medium text-slate-700"
        >
          Description (optional)
        </label>
        <input
          id="ev-desc"
          name="description"
          disabled={disabled}
          maxLength={2000}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
        />
      </div>

      {canPublish ? (
        <label className="inline-flex items-center gap-2 text-xs text-slate-700">
          <input
            type="checkbox"
            name="isPublished"
            disabled={disabled}
            className="rounded border-slate-300"
          />
          Publish immediately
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
        disabled={disabled}
        className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] disabled:bg-slate-300"
      >
        {pending ? "Saving..." : "Save event"}
      </button>
    </form>
  );
}
