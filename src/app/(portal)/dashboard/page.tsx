import Link from "next/link";
import { ArrowRight, Shield } from "lucide-react";
import { CAMPUS_MODULES } from "@/lib/constants/modules";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { ModuleIcon } from "@/components/layout/module-icon";

export const metadata = {
  title: "Dashboard",
};

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();

  const visibleModules = session
    ? CAMPUS_MODULES.filter((mod) => mod.roles.includes(session.role))
    : CAMPUS_MODULES;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#001848] via-[#102a43] to-[#1a3a5c] p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-widest text-[#93c5fd] uppercase">
              MMMUT UniConnect
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight">
              {session
                ? `Welcome${session.profile?.full_name ? `, ${session.profile.full_name}` : ""}`
                : "Student & Campus Dashboard"}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#dbeafe]/90">
              {session
                ? `Active role: ${ROLE_LABELS[session.role]}. Modules below reflect your authorized access.`
                : supabaseReady
                  ? "Sign in to load your personalized attendance, timetable, notices, fees, and exam records."
                  : "All 10 campus modules are wired and ready. Connect your Supabase project in .env.local to activate live authentication and university data."}
            </p>
          </div>

          {session?.role === "admin" ? (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              <Shield className="h-4 w-4" aria-hidden="true" />
              Open Admin Console
            </Link>
          ) : !session ? (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              Login Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleModules.map((mod) => (
          <Link
            key={mod.id}
            href={mod.href}
            id={mod.id}
            className="group flex scroll-mt-6 flex-col rounded-2xl border border-[#c3cad0]/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#2563eb]/50 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#dbeafe] text-[#2563eb] transition group-hover:bg-[#2563eb] group-hover:text-white">
                <ModuleIcon name={mod.iconName} className="h-5 w-5" />
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  mod.status === "ready"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {mod.status === "ready" ? "Ready" : "Planned"}
              </span>
            </div>

            <h2 className="mt-4 text-base font-bold text-[#102a43] group-hover:text-[#2563eb]">
              {mod.title}
            </h2>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#647585]">
              {mod.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f3f4f6] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {mod.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded bg-[#f3f4f6] px-2 py-0.5 text-[11px] font-medium text-[#647585]"
                  >
                    {ROLE_LABELS[role]}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb]">
                Open
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
