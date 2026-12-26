import Link from "next/link";
import { Database } from "lucide-react";

export function SupabaseSetupBanner({
  moduleName,
  requiresAuth = false,
}: {
  moduleName: string;
  requiresAuth?: boolean;
}) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
      <div className="flex items-start gap-3">
        <Database className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <div className="space-y-1.5">
          <p className="font-semibold">
            {requiresAuth
              ? `Sign in to load ${moduleName}`
              : `Connect Supabase to activate ${moduleName}`}
          </p>
          <p className="text-xs leading-relaxed text-amber-800">
            {requiresAuth ? (
              <>
                This module enforces PostgreSQL Row Level Security (RLS).{" "}
                <Link
                  href="/login"
                  className="font-semibold underline underline-offset-2"
                >
                  Sign in
                </Link>{" "}
                to view authorized records.
              </>
            ) : (
              <>
                No mock university records are stored in this repository. Copy{" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                  .env.example
                </code>{" "}
                to{" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                  .env.local
                </code>{" "}
                and apply migrations{" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                  0001
                </code>{" "}
                and{" "}
                <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
                  0002
                </code>{" "}
                to connect live records.
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
