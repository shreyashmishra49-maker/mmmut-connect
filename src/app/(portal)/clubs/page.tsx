import { Users } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { getClubsAndEventsData } from "@/features/clubs/queries";
import {
  toggleEventPublishAction,
  toggleEventRegistrationAction,
} from "@/features/clubs/actions";
import { CLUB_CATEGORY_LABELS } from "@/features/clubs/schemas";
import { ClubForm } from "@/features/clubs/components/club-form";
import { ClubEventForm } from "@/features/clubs/components/event-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "Clubs & Events",
};

export const dynamic = "force-dynamic";

export default async function ClubsPage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const isAdmin = session?.role === "admin";
  const canCreateEvents =
    session?.role === "faculty" || session?.role === "admin";

  const { clubs, events, error } = session
    ? await getClubsAndEventsData(session.userId)
    : { clubs: [], events: [], error: undefined };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-6 py-10 sm:px-10">
      <FeatureBanner
        imageSrc="/wix/event-1.jpg"
        imageAlt="University Cultural and Technical Clubs"
        eyebrow="Campus Life"
        icon={<Users className="h-5 w-5" aria-hidden="true" />}
        title="Clubs & Events"
        description="Campus societies, technical symposiums, cultural fests, event approvals, and student registrations."
      />

      <div className="space-y-6 rounded-[24px] border border-white/80 bg-white/88 p-6 shadow-md backdrop-blur-md sm:p-8">

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Clubs & Events" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Clubs & Events" requiresAuth />
      ) : null}

      {canCreateEvents ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {isAdmin ? <ClubForm /> : null}
          <ClubEventForm
            clubs={clubs.map((c) => ({ id: c.id, name: c.name }))}
            canPublish={isAdmin}
          />
        </div>
      ) : null}

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load clubs &amp; events: {error}
        </p>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Campus Clubs Directory
        </h2>
        {clubs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No clubs registered yet.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clubs.map((club) => (
              <article
                key={club.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {CLUB_CATEGORY_LABELS[club.category]}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-slate-900">
                  {club.name}
                </h3>
                {club.description ? (
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {club.description}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">Events</h2>
        {events.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No events available yet.
          </div>
        ) : (
          <div className="space-y-3">
            {events.map((event) => (
              <article
                key={event.id}
                className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-800">
                      {event.event_date}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {event.clubName}
                    </span>
                    {!event.is_published ? (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                        Draft
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-slate-900">
                    {event.title}
                  </h3>
                  {event.venue ? (
                    <p className="mt-0.5 text-xs text-slate-500">
                      Venue: {event.venue}
                    </p>
                  ) : null}
                  {event.description ? (
                    <p className="mt-1 text-xs text-slate-600">
                      {event.description}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  {session && event.is_published ? (
                    <form action={toggleEventRegistrationAction}>
                      <input type="hidden" name="eventId" value={event.id} />
                      <input
                        type="hidden"
                        name="nextStatus"
                        value={event.isRegistered ? "cancelled" : "registered"}
                      />
                      <button
                        type="submit"
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                          event.isRegistered
                            ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            : "bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
                        }`}
                      >
                        {event.isRegistered ? "Cancel RSVP" : "Register"}
                      </button>
                    </form>
                  ) : null}

                  {isAdmin ? (
                    <form action={toggleEventPublishAction}>
                      <input type="hidden" name="eventId" value={event.id} />
                      <input
                        type="hidden"
                        name="publish"
                        value={event.is_published ? "false" : "true"}
                      />
                      <button
                        type="submit"
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        {event.is_published ? "Unpublish" : "Publish"}
                      </button>
                    </form>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      </div>
    </div>
  );
}
