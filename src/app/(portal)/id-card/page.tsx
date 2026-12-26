import { IdCard, ShieldAlert } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { isSupabaseConfigured } from "@/lib/env";
import { getIdCardViewData } from "@/features/id-card/queries";
import { revokeIdCardAction } from "@/features/id-card/actions";
import { IssueCardForm } from "@/features/id-card/components/issue-card-form";
import { SampleDigitalId } from "@/features/id-card/components/sample-digital-id";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "Digital Student ID",
};

export const dynamic = "force-dynamic";

export default async function IdCardPage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const isAdmin = session?.role === "admin";

  const { ownCard, allCards, branchName, error } = session
    ? await getIdCardViewData(session.userId, isAdmin)
    : { ownCard: null, allCards: [], branchName: null, error: undefined };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-10 sm:px-10">
      <FeatureBanner
        imageSrc="/backdrops/bg-campus-courtyard.jpg"
        imageAlt="Indian University Courtyard Plaza"
        eyebrow="Identity"
        icon={<IdCard className="h-5 w-5" aria-hidden="true" />}
        title="Digital Student ID"
        description="Complete front-and-back digital identity card with QR verification, authorized issuing details, and live status checks."
      />

      {/* Interactive Sample / Demo Digital Student ID + Verification Simulator */}
      <div className="rounded-[24px] border border-white/80 bg-white/86 p-5 shadow-md backdrop-blur-md sm:p-8">
        <SampleDigitalId />
      </div>

      {/* Live Supabase-Issued Official Digital ID Section */}
      <section className="space-y-6 rounded-[24px] border border-white/80 bg-white/88 p-6 shadow-md backdrop-blur-md sm:p-8">
        <div>
          <h2 className="text-xl font-bold text-[#102a43]">
            Your Official Issued ID Card (Supabase)
          </h2>
          <p className="text-xs text-[#647585]">
            Authenticated card issuance, rotation, and SHA-256 verification via{" "}
            <code className="font-mono">/api/id-verify</code>.
          </p>
        </div>

        {!supabaseReady ? (
          <SupabaseSetupBanner moduleName="Official Digital Student ID" />
        ) : !session ? (
          <SupabaseSetupBanner
            moduleName="Official Digital Student ID"
            requiresAuth
          />
        ) : null}

        {error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
            Could not load ID card details: {error}
          </p>
        ) : null}

        {session ? (
          ownCard ? (
            <article className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
              <div className="flex items-center justify-between bg-[#2563eb] px-6 py-4 text-white">
                <div>
                  <p className="text-xs font-medium text-[#dbeafe]">
                    Madan Mohan Malaviya University of Technology
                  </p>
                  <p className="text-sm font-semibold">Digital Campus ID</p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                    ownCard.status === "active"
                      ? "bg-emerald-500/25 text-white"
                      : "bg-red-500/80 text-white"
                  }`}
                >
                  {ownCard.status}
                </span>
              </div>

              <div className="grid gap-6 p-6 sm:grid-cols-2">
                <div className="space-y-2 text-sm">
                  <p className="text-lg font-semibold text-[#102a43]">
                    {session.profile?.full_name || "Profile name pending"}
                  </p>
                  <p className="text-xs text-[#4b5563]">
                    Role: {ROLE_LABELS[session.role]}
                  </p>
                  {branchName ? (
                    <p className="text-xs text-[#4b5563]">
                      Branch: {branchName}
                    </p>
                  ) : null}
                  {session.profile?.roll_number ? (
                    <p className="font-mono text-xs text-[#102a43]">
                      Roll No: {session.profile.roll_number}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5 text-xs text-[#4b5563] sm:text-right">
                  <p className="font-mono text-sm font-semibold text-[#102a43]">
                    {ownCard.card_number}
                  </p>
                  <p>Valid from: {ownCard.valid_from}</p>
                  <p>
                    Valid until: {ownCard.valid_until ?? "Not specified"}
                  </p>
                  <p className="pt-2 text-[11px] text-[#647585]">
                    Verification endpoint: /api/id-verify
                  </p>
                </div>
              </div>
            </article>
          ) : (
            <div className="rounded-xl border border-dashed border-[#c3cad0] bg-[#f8fafc] p-8 text-center text-sm text-[#647585]">
              No official digital ID card has been issued for your account yet.
              Contact an administrator to issue one.
            </div>
          )
        ) : null}

        {isAdmin ? (
          <div className="space-y-4">
            <IssueCardForm />

            {allCards.length > 0 ? (
              <section className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white">
                <div className="border-b border-[#e5e7eb] px-5 py-3">
                  <h3 className="text-sm font-semibold text-[#102a43]">
                    Issued Cards
                  </h3>
                </div>
                <ul className="divide-y divide-[#e5e7eb]">
                  {allCards.map((card) => (
                    <li
                      key={card.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs"
                    >
                      <div>
                        <p className="font-mono font-semibold text-[#102a43]">
                          {card.card_number}
                        </p>
                        <p className="text-[#647585]">
                          Valid {card.valid_from}
                          {card.valid_until ? ` → ${card.valid_until}` : ""} ·{" "}
                          <span className="capitalize">{card.status}</span>
                        </p>
                      </div>
                      {card.status === "active" ? (
                        <form action={revokeIdCardAction}>
                          <input type="hidden" name="id" value={card.id} />
                          <button
                            type="submit"
                            className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1 text-[11px] font-medium text-red-700 hover:bg-red-50"
                          >
                            <ShieldAlert
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            Revoke
                          </button>
                        </form>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        ) : null}
      </section>
    </div>
  );
}
