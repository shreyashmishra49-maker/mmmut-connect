import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/env";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata = {
  title: "Sign In",
};

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const supabaseReady = isSupabaseConfigured();
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>

        <h1 className="mt-5 text-xl font-semibold text-slate-900">
          Sign in to MMMUT Connect
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          Sign in with your Supabase-registered campus account.
        </p>

        {!supabaseReady ? (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-800">
            <p className="font-semibold">Supabase not configured yet</p>
            <p className="mt-1">
              Copy{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                .env.example
              </code>{" "}
              to{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                .env.local
              </code>{" "}
              and add your project URL and anon key to enable sign-in.
            </p>
          </div>
        ) : null}

        {error === "auth_callback_failed" ? (
          <p
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
          >
            Authentication verification failed or the link expired. Please try
            signing in again.
          </p>
        ) : null}

        <LoginForm enabled={supabaseReady} />

        <p className="mt-5 text-center text-xs text-slate-600">
          New student?{" "}
          <Link
            href="/register"
            className="font-medium text-slate-900 underline underline-offset-4 hover:text-slate-700"
          >
            Create an account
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
          <Link
            href="/dashboard"
            className="font-medium text-slate-700 hover:text-slate-900"
          >
            Portal shell
          </Link>
        </div>
      </div>
    </div>
  );
}
