export const metadata = {
  title: "Admin Console",
};

const ADMIN_SECTIONS = [
  {
    title: "Users & Roles",
    description:
      "Verify student profiles, assign Faculty/Administrator roles, and manage roll numbers or employee IDs.",
    phase: "Phase 6",
  },
  {
    title: "Academic Structure",
    description:
      "Manage branches, academic terms, sections, subjects, and faculty assignments.",
    phase: "Phase 2 / Phase 6",
  },
  {
    title: "Content & Campus Ops",
    description:
      "Publish official notices, holidays, branch timetables, clubs, and exam schedules.",
    phase: "Phase 2–5",
  },
  {
    title: "Audit Logs",
    description:
      "Review immutable logs for role changes, fee updates, attendance overrides, and result publishing.",
    phase: "Phase 6",
  },
] as const;

export default function AdminOverviewPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-lg font-semibold text-slate-900">
          Administrator Overview
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Access to this route is gated server-side by{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">
            requireRole([&quot;admin&quot;])
          </code>{" "}
          and backed by PostgreSQL Row Level Security policies.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {ADMIN_SECTIONS.map((item) => (
          <article
            key={item.title}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900">
                {item.title}
              </h2>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                {item.phase}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
