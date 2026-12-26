"use client";

import { useActionState } from "react";
import {
  createBranchAction,
  createSectionAction,
  createSubjectAction,
  createTermAction,
} from "@/features/admin/actions";
import type { AdminActionState } from "@/features/admin/schemas";

const INITIAL: AdminActionState = { status: "idle" };

function StatusMessage({ state }: { state: AdminActionState }) {
  if (!state.message) return null;
  return (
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
  );
}

export function BranchForm() {
  const [state, action, pending] = useActionState(createBranchAction, INITIAL);
  return (
    <form
      action={action}
      className="space-y-3 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">Add Branch</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        <input
          name="code"
          required
          maxLength={20}
          placeholder="Code"
          aria-label="Branch code"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase"
        />
        <input
          name="name"
          required
          maxLength={120}
          placeholder="Branch name"
          aria-label="Branch name"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
        />
      </div>
      <StatusMessage state={state} />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] disabled:bg-slate-400"
      >
        {pending ? "Saving..." : "Add branch"}
      </button>
    </form>
  );
}

export function TermForm() {
  const [state, action, pending] = useActionState(createTermAction, INITIAL);
  return (
    <form
      action={action}
      className="space-y-3 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">
        Add Academic Term
      </h2>
      <input
        name="name"
        required
        maxLength={80}
        placeholder="Term label"
        aria-label="Term name"
        className="block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          name="startsOn"
          type="date"
          aria-label="Start date"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          name="endsOn"
          type="date"
          aria-label="End date"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>
      <label className="inline-flex items-center gap-2 text-xs text-slate-700">
        <input type="checkbox" name="isCurrent" className="rounded" />
        Mark as current term
      </label>
      <StatusMessage state={state} />
      <button
        type="submit"
        disabled={pending}
        className="block rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] disabled:bg-slate-400"
      >
        {pending ? "Saving..." : "Add term"}
      </button>
    </form>
  );
}

export function SectionForm({
  branches,
  terms,
}: {
  branches: { id: string; code: string; name: string }[];
  terms: { id: string; name: string }[];
}) {
  const [state, action, pending] = useActionState(createSectionAction, INITIAL);
  const disabled = pending || branches.length === 0 || terms.length === 0;
  return (
    <form
      action={action}
      className="space-y-3 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">Add Section</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        <select
          name="branchId"
          required
          disabled={disabled}
          aria-label="Branch"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
        >
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.code}
            </option>
          ))}
        </select>
        <select
          name="academicTermId"
          required
          disabled={disabled}
          aria-label="Academic term"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:bg-slate-100"
        >
          {terms.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
        <input
          name="name"
          required
          disabled={disabled}
          maxLength={40}
          placeholder="Section name"
          aria-label="Section name"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
        />
      </div>
      <StatusMessage state={state} />
      <button
        type="submit"
        disabled={disabled}
        className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] disabled:bg-slate-300"
      >
        {pending ? "Saving..." : "Add section"}
      </button>
    </form>
  );
}

export function SubjectForm({
  branches,
}: {
  branches: { id: string; code: string }[];
}) {
  const [state, action, pending] = useActionState(createSubjectAction, INITIAL);
  return (
    <form
      action={action}
      className="space-y-3 rounded-xl border border-slate-200 bg-white p-5"
    >
      <h2 className="text-sm font-semibold text-slate-900">Add Subject</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          name="code"
          required
          maxLength={30}
          placeholder="Subject code"
          aria-label="Subject code"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase"
        />
        <input
          name="name"
          required
          maxLength={140}
          placeholder="Subject name"
          aria-label="Subject name"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          name="branchId"
          defaultValue=""
          aria-label="Branch (optional)"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">All / Common</option>
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.code}
            </option>
          ))}
        </select>
        <div className="grid grid-cols-2 gap-3">
          <input
            name="semesterNumber"
            type="number"
            min={1}
            max={12}
            placeholder="Sem"
            aria-label="Semester"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            name="credits"
            type="number"
            min={0}
            max={20}
            step="0.5"
            placeholder="Credits"
            aria-label="Credits"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>
      <StatusMessage state={state} />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8] disabled:bg-slate-400"
      >
        {pending ? "Saving..." : "Add subject"}
      </button>
    </form>
  );
}
