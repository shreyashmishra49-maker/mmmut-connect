"use client";

import { useActionState } from "react";
import { updateOwnProfileAction } from "@/features/auth/actions";
import { INITIAL_AUTH_STATE } from "@/features/auth/schemas";

export function ProfileForm({
  fullName,
  phone,
}: {
  fullName: string;
  phone: string;
}) {
  const [state, action, pending] = useActionState(
    updateOwnProfileAction,
    INITIAL_AUTH_STATE,
  );

  return (
    <form
      action={action}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Update Personal Details
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="prof-name"
            className="block text-xs font-medium text-slate-700"
          >
            Full name
          </label>
          <input
            id="prof-name"
            name="fullName"
            defaultValue={fullName}
            required
            minLength={2}
            maxLength={120}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="prof-phone"
            className="block text-xs font-medium text-slate-700"
          >
            Phone (optional)
          </label>
          <input
            id="prof-phone"
            name="phone"
            defaultValue={phone}
            maxLength={30}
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
        {pending ? "Saving..." : "Save profile"}
      </button>
    </form>
  );
}
