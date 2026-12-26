import Link from "next/link";
import { Shield } from "lucide-react";
import { requireRole } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { SignOutButton } from "@/features/auth/components/sign-out-button";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (!isSupabaseConfigured()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center">
          <Shield
            className="mx-auto h-8 w-8 text-slate-700"
            aria-hidden="true"
          />
          <h1 className="mt-3 text-lg font-semibold text-slate-900">
            Admin Console Requires Supabase
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Configure{" "}
            <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">
              .env.local
            </code>{" "}
            and sign in with an administrator account to access this area.
          </p>
          <Link
            href="/dashboard"
            className="mt-5 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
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
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3.5">
        <div className="flex items-center gap-2.5">
          <Shield className="h-5 w-5 text-slate-900" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Admin Console
            </p>
            <p className="text-xs text-slate-500">{session.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Portal
          </Link>
          <SignOutButton />
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 p-6">{children}</main>
    </div>
  );
}
