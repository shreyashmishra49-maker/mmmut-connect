import Link from "next/link";
import { Shield } from "lucide-react";
import { requireRole } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { SignOutButton } from "@/features/auth/components/sign-out-button";

export const dynamic = "force-dynamic";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/users", label: "Users & Roles" },
  { href: "/admin/academics", label: "Academics" },
  { href: "/admin/audit", label: "Audit Logs" },
] as const;

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (!isSupabaseConfigured()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-transparent px-6">
        <div className="w-full max-w-md rounded-2xl border border-white/80 bg-white/90 p-7 text-center shadow-lg backdrop-blur-md">
          <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#dbeafe] text-[#2563eb]">
            <Shield className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-lg font-bold text-[#102a43]">
            Admin Console Requires Supabase
          </h1>
          <p className="mt-2 text-sm text-[#647585]">
            Configure{" "}
            <code className="rounded bg-[#f3f4f6] px-1 py-0.5 font-mono text-xs text-[#102a43]">
              .env.local
            </code>{" "}
            and sign in with an administrator account to access this area.
          </p>
          <Link
            href="/dashboard"
            className="mt-5 inline-flex rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1d4ed8]"
          >
            Back to Portal
          </Link>
        </div>
      </div>
    );
  }

  // Server-side authoritative role check (never trust client state).
  const session = await requireRole(["admin"]);

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#102a43]">
      <header className="border-b border-white/70 bg-white/86 text-[#102a43] shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#eef4ff] text-[#2563eb]">
              <Shield className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#102a43]">
                MMMUT UniConnect · Admin Console
              </p>
              <p className="text-xs text-[#647585]">{session.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="rounded-lg border border-[#c3cad0] bg-white px-3 py-1.5 text-xs font-medium text-[#102a43] transition hover:bg-[#f3f4f6]"
            >
              Portal
            </Link>
            <SignOutButton />
          </div>
        </div>

        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto border-t border-[#f3f4f6] px-6 py-2">
          {ADMIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium text-[#4b5563] transition hover:bg-[#eef4ff] hover:text-[#2563eb]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 p-6">{children}</main>
    </div>
  );
}
