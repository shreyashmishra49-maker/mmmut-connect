import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
          <Lock className="h-5 w-5" />
        </div>

        <h1 className="mt-5 text-xl font-semibold text-slate-900">
          Sign in to MMMUT Connect
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Authentication via Supabase Auth will be enabled in{" "}
          <span className="font-medium text-slate-800">Phase 1</span>. No demo
          accounts or hardcoded credentials are bundled in this repository.
        </p>

        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
          <p className="font-medium text-slate-800">
            Supabase status:{" "}
            <span
              className={
                supabaseReady ? "text-emerald-700" : "text-amber-700"
              }
            >
              {supabaseReady ? "Configured" : "Not configured"}
            </span>
          </p>
          <p className="mt-1">
            To connect a project later, copy{" "}
            <code className="rounded bg-slate-200 px-1 py-0.5 font-mono text-[11px]">
              .env.example
            </code>{" "}
            to{" "}
            <code className="rounded bg-slate-200 px-1 py-0.5 font-mono text-[11px]">
              .env.local
            </code>{" "}
            and add your Supabase project URL and keys locally.
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between text-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <Link
            href="/dashboard"
            className="font-medium text-slate-900 underline underline-offset-4 hover:text-slate-700"
          >
            View shell
          </Link>
        </div>
      </div>
    </div>
  );
}
