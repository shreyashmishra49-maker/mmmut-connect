import { User } from "lucide-react";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { ProfileForm } from "@/features/auth/components/profile-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";

export const metadata = {
  title: "Profile",
};

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef4ff] text-[#2563eb]">
          <User className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Profile</h1>
          <p className="text-xs text-slate-500">
            Account details and authoritative role status.
          </p>
        </div>
      </header>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Profile" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Profile" requiresAuth />
      ) : (
        <>
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">Email</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {session.email}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Role</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {ROLE_LABELS[session.role]}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Verification</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {session.profile?.is_verified
                    ? "Verified"
                    : "Pending verification"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Profile UUID</dt>
                <dd className="mt-0.5 break-all font-mono text-xs text-slate-600">
                  {session.userId}
                </dd>
              </div>
            </dl>
          </section>

          <ProfileForm
            fullName={session.profile?.full_name ?? ""}
            phone={session.profile?.phone ?? ""}
          />
        </>
      )}
    </div>
  );
}
