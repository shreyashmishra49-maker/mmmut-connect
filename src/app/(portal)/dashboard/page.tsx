import { CAMPUS_MODULES } from "@/lib/constants/modules";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { ModuleIcon } from "@/components/layout/module-icon";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-lg font-semibold text-slate-900">
          Portal Workspace (Phase 0 Shell)
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Authentication, PostgreSQL schema migrations, Row Level Security
          policies, and role-specific dashboards (Student, Faculty,
          Administrator) will be wired in Phase 1 before connecting individual
          modules.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {CAMPUS_MODULES.map((mod) => (
          <article
            key={mod.id}
            id={mod.id}
            className="scroll-mt-6 rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                  <ModuleIcon name={mod.iconName} className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    {mod.title}
                  </h2>
                  <p className="text-xs text-slate-500">Scheduled: {mod.phase}</p>
                </div>
              </div>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
                Planned
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {mod.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {mod.roles.map((role) => (
                <span
                  key={role}
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                >
                  {ROLE_LABELS[role]}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
