import { IdCard, ShieldAlert } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { isSupabaseConfigured } from "@/lib/env";
import { getIdCardViewData } from "@/features/id-card/queries";
import { revokeIdCardAction } from "@/features/id-card/actions";
import { IssueCardForm } from "@/features/id-card/components/issue-card-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";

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
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef4ff] text-[#2563eb]">
          <IdCard className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Digital Student ID
          </h1>
          <p className="text-xs text-slate-500">
            Revocable campus identity card backed by SHA-256 hashed verification
            tokens.
          </p>
        </div>
      </header>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Digital Student ID" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Digital Student ID" requiresAuth />
      ) : null}

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load ID card details: {error}
        </p>
      ) : null}

      {session ? (
        ownCard ? (
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between bg-[#2563eb] px-6 py-4 text-white">
              <div>
                <p className="text-xs font-medium text-slate-300">
                  Madan Mohan Malaviya University of Technology
                </p>
                <p className="text-sm font-semibold">Digital Campus ID</p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                  ownCard.status === "active"
                    ? "bg-emerald-500/20 text-emerald-200"
                    : "bg-red-500/20 text-red-200"
                }`}
              >
                {ownCard.status}
              </span>
            </div>

            <div className="grid gap-6 p-6 sm:grid-cols-2">
              <div className="space-y-2 text-sm">
                <p className="text-lg font-semibold text-slate-900">
                  {session.profile?.full_name || "Profile name pending"}
                </p>
                <p className="text-xs text-slate-600">
                  Role: {ROLE_LABELS[session.role]}
                </p>
                {branchName ? (
                  <p className="text-xs text-slate-600">Branch: {branchName}</p>
                ) : null}
                {session.profile?.roll_number ? (
                  <p className="font-mono text-xs text-slate-700">
                    Roll No: {session.profile.roll_number}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 sm:text-right">
                <p className="font-mono text-sm font-semibold text-slate-900">
                  {ownCard.card_number}
                </p>
                <p>Valid from: {ownCard.valid_from}</p>
                <p>
                  Valid until: {ownCard.valid_until ?? "Not specified"}
                </p>
                <p className="pt-2 text-[11px] text-slate-400">
                  Verification endpoint: /api/id-verify
                </p>
              </div>
            </div>
          </article>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No digital ID card has been issued for your account yet. Contact an
            administrator to issue one.
          </div>
        )
      ) : null}

      {isAdmin ? (
        <div className="space-y-4">
          <IssueCardForm />

          {allCards.length > 0 ? (
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-5 py-3">
                <h2 className="text-sm font-semibold text-slate-900">
                  Issued Cards
                </h2>
              </div>
              <ul className="divide-y divide-slate-200">
                {allCards.map((card) => (
                  <li
                    key={card.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs"
                  >
                    <div>
                      <p className="font-mono font-semibold text-slate-900">
                        {card.card_number}
                      </p>
                      <p className="text-slate-500">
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
                          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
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
    </div>
  );
}
