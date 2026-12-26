import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { CAMPUS_MODULES } from "@/lib/constants/modules";
import { ROLE_LABELS, USER_ROLES } from "@/lib/auth/roles";
import { isSupabaseConfigured } from "@/lib/env";
import { ModuleIcon } from "@/components/layout/module-icon";

export default function HomePage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-semibold text-white">
              MC
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight text-slate-900">
                MMMUT Connect
              </p>
              <p className="text-xs text-slate-500">Digital Campus Ecosystem</p>
            </div>
          </Link>

          <nav className="flex items-center gap-3 text-sm">
            <Link
              href="/dashboard"
              className="rounded-md px-3 py-1.5 font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Portal Preview
            </Link>
            <Link
              href="/login"
              className="rounded-md bg-slate-900 px-3.5 py-1.5 font-medium text-white transition hover:bg-slate-800"
            >
              Sign in
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-14">
        <section className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            Phase 0 Foundation · Supabase{" "}
            {supabaseReady ? "Configured" : "Not Yet Connected"}
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Unified Digital Campus Ecosystem for MMMUT
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Production-oriented web platform architecture for Madan Mohan
            Malaviya University of Technology, Gorakhpur — built with Next.js
            App Router, TypeScript, Tailwind CSS, and Supabase with Row Level
            Security.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Open Portal Shell
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/api/health"
              className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Health Check
            </Link>
          </div>
        </section>

        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Planned Campus Modules
              </h2>
              <p className="text-sm text-slate-600">
                Architectural roadmap — individual modules will be implemented
                in subsequent phases with official university data.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {USER_ROLES.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600"
                >
                  {ROLE_LABELS[role]}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAMPUS_MODULES.map((mod) => (
              <Link
                key={mod.id}
                href={mod.href}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition group-hover:bg-slate-900 group-hover:text-white">
                    <ModuleIcon name={mod.iconName} className="h-4.5 w-4.5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                    {mod.phase}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-semibold text-slate-900">
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {mod.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-slate-500">
          <span>
            MMMUT Connect · Madan Mohan Malaviya University of Technology,
            Gorakhpur
          </span>
          <span>Architecture foundation — no demo credentials or seed data</span>
        </div>
      </footer>
    </div>
  );
}
