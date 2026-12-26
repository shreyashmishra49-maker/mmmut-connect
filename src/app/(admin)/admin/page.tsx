import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Admin Console",
};

const ADMIN_SECTIONS = [
  {
    title: "Users & Roles",
    href: "/admin/users",
    description:
      "Verify student profiles and assign Student, Faculty, or Administrator roles with audit logging.",
  },
  {
    title: "Academic Structure",
    href: "/admin/academics",
    description:
      "Manage branches, academic terms, sections, and subjects powering timetables, attendance, and exams.",
  },
  {
    title: "Audit Logs",
    href: "/admin/audit",
    description:
      "Inspect immutable records of role updates and academic configuration changes.",
  },
  {
    title: "Campus Modules",
    href: "/dashboard",
    description:
      "Manage notices, holidays, ID cards, fee ledgers, clubs, and exam result publishing from the portal.",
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
          Access to every route in this console is gated server-side by{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">
            requireRole([&quot;admin&quot;])
          </code>{" "}
          and enforced in PostgreSQL via Row Level Security.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {ADMIN_SECTIONS.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                {item.title}
              </h2>
              <ArrowRight
                className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-900"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
