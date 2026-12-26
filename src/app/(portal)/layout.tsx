import Link from "next/link";
import { Shield } from "lucide-react";
import { CAMPUS_MODULES } from "@/lib/constants/modules";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { ModuleIcon } from "@/components/layout/module-icon";
import { SignOutButton } from "@/features/auth/components/sign-out-button";

export const dynamic = "force-dynamic";

export default async function PortalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();

  const visibleModules = session
    ? CAMPUS_MODULES.filter((mod) => mod.roles.includes(session.role))
    : CAMPUS_MODULES;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="border-b border-slate-200 px-5 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white">
              MC
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-900">
                MMMUT Connect
              </p>
              <p className="text-[11px] text-slate-500">
                {session ? ROLE_LABELS[session.role] : "Portal Preview"}
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <Link
            href="/dashboard"
            className="block rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-900"
          >
            Overview
          </Link>
          <Link
            href="/profile"
            className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Profile
          </Link>

          {session?.role === "admin" ? (
            <Link
              href="/admin"
              className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Admin Console</span>
            </Link>
          ) : null}

          <p className="px-3 pt-4 pb-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Modules
          </p>
          {visibleModules.map((mod) => (
            <Link
              key={mod.id}
              href={mod.href}
              className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <ModuleIcon name={mod.iconName} className="h-4 w-4 shrink-0" />
              <span className="truncate">{mod.title}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          {session
            ? `Signed in as ${session.email}`
            : supabaseReady
              ? "Not signed in"
              : "Connect Supabase in .env.local"}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-3.5">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {session
                ? `${ROLE_LABELS[session.role]} Portal`
                : "Campus Portal Preview"}
            </p>
            <p className="text-xs text-slate-500">
              {session
                ? session.profile?.is_verified
                  ? "Verified account"
                  : "Account pending institutional verification"
                : "Phase 1 foundation · Auth & RBAC ready"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {session ? (
              <SignOutButton />
            ) : (
              <Link
                href="/login"
                className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
              >
                Sign in
              </Link>
            )}
            <Link
              href="/"
              className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Home
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
