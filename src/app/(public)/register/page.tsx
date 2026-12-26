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
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#001848] via-[#102a43] to-[#1a3a5c] px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white p-8 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563eb] text-white shadow-sm">
            <UserPlus className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-[#2563eb] uppercase">
              MMMUT UniConnect
            </p>
            <h1 className="text-lg font-bold text-[#102a43]">
              Create student account
            </h1>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#647585]">
          Self-registration creates an unverified{" "}
          <span className="font-semibold text-[#102a43]">Student</span> profile.
          Faculty and Administrator roles are assigned strictly by
          administrators.
        </p>

        {!supabaseReady ? (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-800">
            <p className="font-semibold">Supabase not configured yet</p>
            <p className="mt-1">
              Configure{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                .env.local
              </code>{" "}
              and apply migrations{" "}
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                0001
              </code>
              –
              <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                0005
              </code>{" "}
              before registering users.
            </p>
          </div>
        ) : null}

        <RegisterForm enabled={supabaseReady} />

        <p className="mt-5 text-center text-xs text-[#647585]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#2563eb] hover:text-[#1d4ed8] hover:underline"
          >
            Sign in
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
        </div>
      </div>
    </div>
  );
}
