import { User } from "lucide-react";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { ProfileForm } from "@/features/auth/components/profile-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "Profile",
};

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-10 sm:px-10">
      <FeatureBanner
        imageSrc="/backdrops/campus-main.jpg"
        imageAlt="University Campus Profile"
        eyebrow="Account"
        icon={<User className="h-5 w-5" aria-hidden="true" />}
        title="Profile"
        description="Account details, verification status, and authoritative campus role."
      />

      <div className="space-y-6 rounded-[24px] border border-white/80 bg-white/88 p-6 shadow-md backdrop-blur-md sm:p-8">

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
    </div>
  );
}
