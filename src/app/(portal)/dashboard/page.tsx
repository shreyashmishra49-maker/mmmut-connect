import Link from "next/link";
import { Shield } from "lucide-react";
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
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">
              {session
                ? `Welcome${session.profile?.full_name ? `, ${session.profile.full_name}` : ""}`
                : "Portal Workspace (Phase 1 Foundation)"}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              {session
                ? `Active role: ${ROLE_LABELS[session.role]}. Modules below reflect your role permissions.`
                : supabaseReady
                  ? "Sign in to view your role-specific dashboard and protected modules."
                  : "Auth routes, SQL migration (0001_core_identity_and_academics.sql), RLS policies, and role guards are ready. Connect Supabase in .env.local to activate live sessions."}
            </p>
          </div>

          {session?.role === "admin" ? (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800"
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              Open Admin Console
            </Link>
          ) : null}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {visibleModules.map((mod) => (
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
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  mod.status === "ready"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {mod.status === "ready" ? "Ready" : "Planned"}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {mod.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {mod.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                  >
                    {ROLE_LABELS[role]}
                  </span>
                ))}
              </div>
              {mod.status === "ready" ? (
                <Link
                  href={mod.href}
                  className="text-xs font-medium text-slate-900 underline underline-offset-4 hover:text-slate-700"
                >
                  Open
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
