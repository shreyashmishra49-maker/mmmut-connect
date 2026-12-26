import Link from "next/link";
import { getCurrentSession } from "@/lib/auth/session";
import { listNotices } from "@/features/notices/queries";
import { getClubsAndEventsData } from "@/features/clubs/queries";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const dynamic = "force-dynamic";

const ESSENTIAL_RESOURCES = [
  {
    title: "Student Dashboard",
    href: "/dashboard",
    icon: "/wix/hero-campus.jpg",
    bg: "/backdrops/campus-main.jpg",
    description:
      "Access your personalized academic overview, attendance records, and real-time grade tracking.",
  },
  {
    title: "Digital Library",
    href: "/resources",
    icon: "/wix/res-dashboard.jpg",
    bg: "/backdrops/bg-library.jpg",
    description:
      "Browse through academic notes, syllabi, journals, and study manuals from campus collections.",
  },
  {
    title: "Class Timetable",
    href: "/timetable",
    icon: "/wix/res-library.jpg",
    bg: "/backdrops/bg-classroom.jpg",
    description:
      "View your daily lecture timings, laboratory sessions, and venue details for the current semester.",
  },
  {
    title: "Academic Calendar",
    href: "/calendar",
    icon: "/wix/res-timetable.jpg",
    bg: "/backdrops/bg-campus-courtyard.jpg",
    description:
      "Stay informed about important university dates, examination schedules, holidays, and campus events.",
  },
] as const;

const NOTICE_SLOTS = [
  {
    num: "01",
    title: "Examination Schedules & Circulars",
    description:
      "Tentative and final timetables for minor, major, practical, and viva examinations appear here once published.",
    href: "/notices?category=exam",
  },
  {
    num: "02",
    title: "Academic & Alumni Announcements",
    description:
      "Department updates, homecoming announcements, and university-wide academic notices for students and faculty.",
    href: "/notices?category=academic",
  },
  {
    num: "03",
    title: "Campus Infrastructure & General Updates",
    description:
      "Scheduled campus maintenance notifications, IT services updates, and general administrative circulars.",
    href: "/notices?category=general",
  },
  {
    num: "04",
    title: "Hackathons, Competitions & Events",
    description:
      "Registration alerts for technical competitions, symposiums, and inter-university coding events.",
    href: "/notices?category=event",
  },
] as const;

const EVENT_SLOTS = [
  {
    img: "/wix/res-calendar.jpg",
    tag: "TECHNICAL",
    title: "Technical Symposiums & Robotics",
    description:
      "Annual technical festivals, robotics challenges, coding marathons, and innovation expos.",
    cta: "Register Now",
    href: "/clubs",
  },
  {
    img: "/wix/event-1.jpg",
    tag: "CULTURAL",
    title: "Arts & Cultural Festivals",
    description:
      "Music, dance, theater, and literary showcases celebrating creativity across campus.",
    cta: "View Schedule",
    href: "/clubs",
  },
  {
    img: "/wix/event-2.jpg",
    tag: "WORKSHOPS",
    title: "Automation & AI Summits",
    description:
      "Hands-on technical training sessions led by faculty and visiting experts.",
    cta: "Enroll Now",
    href: "/calendar",
  },
  {
    img: "/wix/event-3.jpg",
    tag: "SPORTS",
    title: "Annual Sports Meet",
    description:
      "Inter-departmental athletics, outdoor games, and indoor tournaments for students.",
    cta: "Participate",
    href: "/clubs",
  },
] as const;

export default async function HomePage() {
  const session = await getCurrentSession();
  const liveNotices = session ? (await listNotices()).items.slice(0, 4) : [];
  const liveEvents = session
    ? (await getClubsAndEventsData(session.userId)).events
        .filter((e) => e.is_published)
        .slice(0, 4)
    : [];

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#102a43]">
      <SiteHeader />

      <main className="flex-1">
        {/* Rounded Full-Width Campus Hero Card matching Wix home.png */}
        <section className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-10 sm:pt-8">
          <div className="relative overflow-hidden rounded-[28px] bg-[#102a43] shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/wix/campus-hero-building.jpg"
              alt="MMMUT Campus"
              className="h-[460px] w-full object-cover object-center sm:h-[600px]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0b1f38]/90 via-[#0b1f38]/55 to-transparent"
            />
            <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-16">
              <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Campus
                <br />
                Connected
              </h1>
              <p className="mt-6 max-w-lg text-base text-white/95 sm:text-lg">
                Access your portal for resources, updates, and more.
              </p>
              <div className="mt-8 w-full max-w-md">
                <Link
                  href={session ? "/dashboard" : "/login"}
                  className="block w-full rounded-full bg-[#2563eb] px-8 py-4 text-center text-sm font-semibold text-white shadow-md transition hover:bg-[#1d4ed8]"
                >
                  {session ? "Open Dashboard" : "Login Now"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Essential Resources (4 cards with photographic campus/feature backdrops) */}
        <section className="mx-auto max-w-[1360px] px-6 py-20 sm:px-10">
          <h2 className="text-center text-3xl font-bold tracking-tight text-[#102a43] sm:text-4xl">
            Essential Resources
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ESSENTIAL_RESOURCES.map((item) => (
              <article
                key={item.title}
                className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-white/80 bg-white/88 px-7 py-10 text-center shadow-md backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Subtle photographic category backdrop */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.bg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18 transition duration-500 group-hover:scale-105 group-hover:opacity-26"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/78 via-white/84 to-white/92"
                />
                <div className="relative z-10 flex flex-1 flex-col items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="h-16 w-16 rounded-xl object-cover shadow-sm ring-2 ring-white"
                  />
                  <h3 className="mt-6 text-lg font-bold text-[#102a43]">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4b5563]">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-6 inline-flex rounded-full bg-[#2563eb] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8]"
                  >
                    Open
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Latest Notices (Frosted panel over campus backdrop) */}
        <section className="mx-auto max-w-[1360px] px-6 py-8 sm:px-10">
          <div className="rounded-[24px] border border-white/80 bg-white/86 p-8 shadow-md backdrop-blur-md sm:p-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-[#102a43] sm:text-4xl">
              Latest Notices
            </h2>
            <Link
              href="/notices"
              className="text-sm font-medium text-[#2563eb] underline underline-offset-4 hover:text-[#1d4ed8]"
            >
              View All
            </Link>
          </div>

          <div className="mt-10 border-t border-[#4b5563]/40">
            {liveNotices.length > 0
              ? liveNotices.map((notice, idx) => (
                  <Link
                    key={notice.id}
                    href="/notices"
                    className="group grid gap-4 border-b border-[#4b5563]/30 py-8 transition hover:bg-[#eef4ff]/60 sm:grid-cols-[120px_1fr] sm:px-3"
                  >
                    <span className="text-2xl font-bold text-[#2563eb]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#102a43] group-hover:text-[#2563eb]">
                        {notice.title}
                      </h3>
                      <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#4b5563]">
                        {notice.body}
                      </p>
                    </div>
                  </Link>
                ))
              : NOTICE_SLOTS.map((slot) => (
                  <Link
                    key={slot.num}
                    href={slot.href}
                    className="group grid gap-4 border-b border-[#4b5563]/30 py-8 transition hover:bg-[#eef4ff]/60 sm:grid-cols-[120px_1fr] sm:px-3"
                  >
                    <span className="text-2xl font-bold text-[#2563eb]">
                      {slot.num}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#102a43] group-hover:text-[#2563eb]">
                        {slot.title}
                      </h3>
                      <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#4b5563]">
                        {slot.description}
                      </p>
                    </div>
                  </Link>
                ))}
          </div>
          </div>
        </section>

        {/* Upcoming Events (Visual cards in frosted panel) */}
        <section className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10">
          <div className="rounded-[24px] border border-white/80 bg-white/86 p-8 shadow-md backdrop-blur-md sm:p-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#102a43] sm:text-4xl">
              Upcoming Events
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
              Explore the vibrant campus life at MMMUT through technical
              symposiums, cultural fests, and skill-building workshops.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {liveEvents.length > 0
              ? liveEvents.map((ev, idx) => (
                  <article
                    key={ev.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={EVENT_SLOTS[idx % EVENT_SLOTS.length].img}
                      alt={ev.title}
                      className="h-44 w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-bold tracking-wider text-[#2563eb] uppercase">
                        {ev.event_date}
                      </p>
                      <h3 className="mt-2 text-base font-bold text-[#102a43]">
                        {ev.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm text-[#4b5563]">
                        {ev.description || ev.clubName}
                      </p>
                      <Link
                        href="/clubs"
                        className="mt-5 inline-flex items-center justify-center rounded-full border border-[#2563eb] px-4 py-2 text-xs font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
                      >
                        Register Now
                      </Link>
                    </div>
                  </article>
                ))
              : EVENT_SLOTS.map((slot) => (
                  <article
                    key={slot.tag}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slot.img}
                      alt={slot.title}
                      className="h-44 w-full object-cover"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-bold tracking-wider text-[#2563eb] uppercase">
                        {slot.tag}
                      </p>
                      <h3 className="mt-2 text-base font-bold text-[#102a43]">
                        {slot.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm text-[#4b5563]">
                        {slot.description}
                      </p>
                      <Link
                        href={slot.href}
                        className="mt-5 inline-flex items-center justify-center rounded-full border border-[#2563eb] px-4 py-2 text-xs font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
                      >
                        {slot.cta}
                      </Link>
                    </div>
                  </article>
                ))}
          </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
