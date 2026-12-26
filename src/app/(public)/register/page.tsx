import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/env";
import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata = {
  title: "Register",
};

export const dynamic = "force-dynamic";

export default function RegisterPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
          <UserPlus className="h-5 w-5" aria-hidden="true" />
        </div>

        <h1 className="mt-5 text-xl font-semibold text-slate-900">
          Create a student account
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          Self-registration creates an unverified{" "}
          <span className="font-medium text-slate-800">Student</span> profile.
          Faculty and Administrator roles are assigned strictly by
          administrators.
        </p>

        {!supabaseReady ? (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-800">
            <p className="font-semibold">Supabase not configured yet</p>
            <p className="mt-1">
              Configure{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                .env.local
              </code>{" "}
              and run migration{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                0001_core_identity_and_academics.sql
              </code>{" "}
              before registering users.
            </p>
          </div>
        ) : null}

        <RegisterForm enabled={supabaseReady} />

        <p className="mt-5 text-center text-xs text-slate-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-slate-900 underline underline-offset-4 hover:text-slate-700"
          >
            Sign in
          </Link>
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
