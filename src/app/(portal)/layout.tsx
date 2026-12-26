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
    <div className="flex min-h-screen bg-[#f3f4f6] text-[#102a43]">
      {/* Deep Navy Brand Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#102a43] text-white lg:flex">
        <div className="border-b border-white/10 px-5 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563eb] text-xs font-bold text-white">
              MC
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-white">MMMUT UniConnect</p>
              <p className="text-[11px] text-[#dbeafe]/80">
                {session ? ROLE_LABELS[session.role] : "Campus Portal"}
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <Link
            href="/dashboard"
            className="block rounded-lg bg-[#2563eb] px-3 py-2 text-sm font-semibold text-white"
          >
            Overview
          </Link>
          <Link
            href="/profile"
            className="block rounded-lg px-3 py-2 text-sm text-[#dbeafe] transition hover:bg-white/10 hover:text-white"
          >
            Profile
          </Link>

          {session?.role === "admin" ? (
            <Link
              href="/admin"
              className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#dbeafe] transition hover:bg-white/10 hover:text-white"
            >
              <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Admin Console</span>
            </Link>
          ) : null}

          <p className="px-3 pt-5 pb-1 text-[11px] font-semibold tracking-wider text-[#c3cad0]/70 uppercase">
            Modules
          </p>
          {visibleModules.map((mod) => (
            <Link
              key={mod.id}
              href={mod.href}
              className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-[#dbeafe]/90 transition hover:bg-white/10 hover:text-white"
            >
              <ModuleIcon
                name={mod.iconName}
                className="h-4 w-4 shrink-0 text-[#60a5fa]"
              />
              <span className="truncate">{mod.title}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/10 px-5 py-3 text-xs text-[#c3cad0]">
          {session
            ? session.email
            : supabaseReady
              ? "Not signed in"
              : "Connect Supabase in .env.local"}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-[#c3cad0]/70 bg-white px-6 py-3.5">
          <div>
            <p className="text-sm font-bold text-[#102a43]">
              {session
                ? `${ROLE_LABELS[session.role]} Portal`
                : "Campus Portal"}
            </p>
            <p className="text-xs text-[#647585]">
              {session
                ? session.profile?.is_verified
                  ? "Verified university account"
                  : "Account pending institutional verification"
                : "MMMUT UniConnect · Unified Digital Campus Ecosystem"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {session ? (
              <SignOutButton />
            ) : (
              <Link
                href="/login"
                className="rounded-lg bg-[#2563eb] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
              >
                Login Now
              </Link>
            )}
            <Link
              href="/"
              className="rounded-lg border border-[#c3cad0] bg-white px-3 py-1.5 text-xs font-medium text-[#102a43] transition hover:bg-[#f3f4f6]"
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
