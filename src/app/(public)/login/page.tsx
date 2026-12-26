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
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-12">
      {/* Dedicated crisp campus courtyard backdrop for sign-in */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/backdrops/bg-campus-courtyard.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b1f38]/55 via-[#eef4ff]/52 to-white/65 backdrop-blur-[2px]" />
      </div>
      <div className="w-full max-w-md rounded-2xl border border-white/80 bg-white/92 p-8 shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563eb] text-white shadow-sm">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-[#2563eb] uppercase">
              MMMUT UniConnect
            </p>
            <h1 className="text-lg font-bold text-[#102a43]">Sign in</h1>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#647585]">
          Access your unified campus portal with your Supabase-registered
          account.
        </p>

        {!supabaseReady ? (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-800">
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

        <p className="mt-5 text-center text-xs text-[#647585]">
          New student?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#2563eb] hover:text-[#1d4ed8] hover:underline"
          >
            Create an account
          </Link>
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-[#f3f4f6] pt-4 text-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-[#647585] hover:text-[#102a43]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Home
          </Link>
          <Link
            href="/dashboard"
            className="font-medium text-[#102a43] hover:text-[#2563eb]"
          >
            Explore Portal
          </Link>
        </div>
      </div>
    </div>
  );
}
