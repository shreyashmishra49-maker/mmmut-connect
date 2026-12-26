import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  LayoutDashboard,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { CAMPUS_MODULES } from "@/lib/constants/modules";
import { isSupabaseConfigured } from "@/lib/env";
import { getCurrentSession } from "@/lib/auth/session";
import { listNotices } from "@/features/notices/queries";
import { getClubsAndEventsData } from "@/features/clubs/queries";
import { ModuleIcon } from "@/components/layout/module-icon";

export const dynamic = "force-dynamic";

const TOP_NAV = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/resources", label: "Digital Library" },
  { href: "/notices", label: "Notices" },
  { href: "/timetable", label: "Timetable" },
  { href: "/calendar", label: "Calendar" },
  { href: "/clubs", label: "Events" },
  { href: "/exams", label: "Exams" },
] as const;

const ESSENTIAL_RESOURCES = [
  {
    title: "Student Dashboard",
    href: "/dashboard",
    description:
      "Access your personalized academic overview, attendance records, and campus updates in one place.",
    icon: LayoutDashboard,
  },
  {
    title: "Digital Library",
    href: "/resources",
    description:
      "Browse branch and semester-wise notes, syllabi, lab manuals, and previous year question papers.",
    icon: BookOpen,
  },
  {
    title: "Class Timetable",
    href: "/timetable",
    description:
      "View your daily lecture timings, laboratory sessions, and room assignments for the current term.",
    icon: Clock,
  },
  {
    title: "Academic Calendar",
    href: "/calendar",
    description:
      "Stay informed about important university dates, examination schedules, holidays, and personal plans.",
    icon: CalendarDays,
  },
] as const;

const NOTICE_SLOTS = [
  {
    num: "01",
    category: "examination",
    title: "Examination Schedules & Circulars",
    description:
      "Official minor, major, practical, and viva notices appear here once published via the authenticated Notice Board.",
    href: "/notices?category=exam",
  },
  {
    num: "02",
    category: "academic",
    title: "Academic & Departmental Updates",
    description:
      "Course announcements, registration windows, and branch-scoped instructions posted by faculty and administrators.",
    href: "/notices?category=academic",
  },
  {
    num: "03",
    category: "general",
    title: "Campus Infrastructure & General Notices",
    description:
      "Campus-wide operational updates, maintenance notices, and administrative announcements.",
    href: "/notices?category=general",
  },
  {
    num: "04",
    category: "event",
    title: "Competitions, Hackathons & Drives",
    description:
      "Announcements for university symposiums, student activities, and registration deadlines.",
    href: "/notices?category=event",
  },
] as const;

const EVENT_CATEGORIES = [
  {
    tag: "TECHNICAL",
    title: "Technical Symposiums & Hackathons",
    description:
      "Explore coding marathons, robotics exhibitions, and engineering workshops organized by campus societies.",
    cta: "Explore Events",
    href: "/clubs",
  },
  {
    tag: "CULTURAL",
    title: "Arts, Music & Cultural Fests",
    description:
      "Discover performances, literary showcases, theater, and annual campus celebrations open for student participation.",
    cta: "View Clubs",
    href: "/clubs",
  },
  {
    tag: "WORKSHOPS",
    title: "Skill-Building Seminars & Summits",
    description:
      "Hands-on sessions, expert talks, and certification programs hosted across academic departments.",
    cta: "Browse Calendar",
    href: "/calendar",
  },
  {
    tag: "SPORTS",
    title: "Athletics & Inter-Branch Meets",
    description:
      "Track university sports tournaments, indoor competitions, and campus wellness activities.",
    cta: "Open Portal",
    href: "/clubs",
  },
] as const;

export default async function HomePage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();

  const liveNotices = session ? (await listNotices()).items.slice(0, 4) : [];
  const liveEvents = session
    ? (await getClubsAndEventsData(session.userId)).events
        .filter((e) => e.is_published)
        .slice(0, 4)
    : [];

  return (
    <div className="flex min-h-screen flex-col bg-[#f3f4f6] text-[#102a43]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#c3cad0]/70 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#102a43] text-xs font-bold tracking-tight text-white shadow-sm">
              MC
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-tight text-[#102a43]">
                MMMUT UniConnect
              </p>
              <p className="text-[11px] text-[#647585]">Digital Campus Hub</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {TOP_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm font-medium text-[#102a43]/80 transition hover:bg-[#dbeafe]/60 hover:text-[#102a43]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href={session ? "/dashboard" : "/login"}
              className="rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8]"
            >
              {session ? "Open Portal" : "Login Now"}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Band */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#001848] via-[#102a43] to-[#1a3a5c] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 25%, #2563eb 0%, transparent 45%), radial-gradient(circle at 15% 80%, #dbeafe 0%, transparent 38%)",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-[#dbeafe] backdrop-blur">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Madan Mohan Malaviya University of Technology, Gorakhpur
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
                Campus Connected
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#dbeafe]/90 sm:text-xl">
                Access your unified portal for academic resources, live updates,
                timetables, attendance, student services, and more.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  href={session ? "/dashboard" : "/login"}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#1d4ed8]"
                >
                  {session ? "Go to Dashboard" : "Login Now"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center rounded-lg border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Explore Modules
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Essential Resources (4-card spotlight) */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-widest text-[#2563eb] uppercase">
                Quick Access
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#102a43] sm:text-3xl">
                Essential Resources
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8]"
            >
              View all 10 modules
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ESSENTIAL_RESOURCES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.href}
                  className="group flex flex-col rounded-2xl border border-[#c3cad0]/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#2563eb]/50 hover:shadow-md"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#dbeafe] text-[#2563eb] transition group-hover:bg-[#2563eb] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-[#102a43]">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#647585]">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] transition group-hover:gap-2"
                  >
                    Open
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>

          {/* All Campus Modules Compact Strip */}
          <div className="mt-8 rounded-2xl border border-[#c3cad0]/80 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <p className="text-xs font-semibold tracking-wider text-[#647585] uppercase">
                Complete Ecosystem Modules
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11px] font-medium text-[#2563eb]">
                Supabase {supabaseReady ? "Connected" : "Ready to Connect"}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {CAMPUS_MODULES.map((mod) => (
                <Link
                  key={mod.id}
                  href={mod.href}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#c3cad0]/70 bg-[#f3f4f6]/60 px-3 py-1.5 text-xs font-medium text-[#102a43] transition hover:border-[#2563eb]/50 hover:bg-[#dbeafe]/50"
                >
                  <ModuleIcon
                    name={mod.iconName}
                    className="h-3.5 w-3.5 text-[#2563eb]"
                  />
                  {mod.title}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Notices (01–04 editorial numbered list) */}
        <section className="border-y border-[#c3cad0]/60 bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#2563eb] uppercase">
                  Announcements
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#102a43] sm:text-3xl">
                  Latest Notices
                </h2>
              </div>
              <Link
                href="/notices"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8]"
              >
                Open Notice Board
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {liveNotices.length > 0
                ? liveNotices.map((notice, idx) => (
                    <Link
                      key={notice.id}
                      href="/notices"
                      className="group flex gap-5 rounded-2xl border border-[#c3cad0]/70 bg-[#f3f4f6]/40 p-6 transition hover:border-[#2563eb]/50 hover:bg-[#eef4ff]/50"
                    >
                      <span className="font-mono text-2xl font-bold text-[#2563eb]/80">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold tracking-wider text-[#647585] uppercase">
                          {notice.category} ·{" "}
                          {new Date(notice.published_at).toLocaleDateString()}
                        </p>
                        <h3 className="mt-1 text-base font-bold text-[#102a43] group-hover:text-[#2563eb]">
                          {notice.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#647585]">
                          {notice.body}
                        </p>
                      </div>
                    </Link>
                  ))
                : NOTICE_SLOTS.map((slot) => (
                    <Link
                      key={slot.num}
                      href={slot.href}
                      className="group flex gap-5 rounded-2xl border border-[#c3cad0]/70 bg-[#f3f4f6]/40 p-6 transition hover:border-[#2563eb]/50 hover:bg-[#eef4ff]/50"
                    >
                      <span className="font-mono text-2xl font-bold text-[#2563eb]/80">
                        {slot.num}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold tracking-wider text-[#647585] uppercase">
                          {slot.category} · Live Feed Ready
                        </p>
                        <h3 className="mt-1 text-base font-bold text-[#102a43] group-hover:text-[#2563eb]">
                          {slot.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#647585]">
                          {slot.description}
                        </p>
                      </div>
                    </Link>
                  ))}
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#2563eb] uppercase">
                Campus Life
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#102a43] sm:text-3xl">
                Upcoming Events
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#647585]">
                Explore technical symposiums, cultural fests, skill-building
                workshops, and inter-departmental competitions across MMMUT.
              </p>
            </div>
            <Link
              href="/clubs"
              className="rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8]"
            >
              View All Events
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {liveEvents.length > 0
              ? liveEvents.map((ev) => (
                  <article
                    key={ev.id}
                    className="flex flex-col rounded-2xl border border-[#c3cad0]/80 bg-white p-6 shadow-sm transition hover:border-[#2563eb]/50 hover:shadow-md"
                  >
                    <p className="font-mono text-xs font-bold tracking-wider text-[#2563eb] uppercase">
                      {ev.event_date}
                    </p>
                    <h3 className="mt-2 text-base font-bold text-[#102a43]">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#647585]">
                      {ev.clubName}
                      {ev.venue ? ` · ${ev.venue}` : ""}
                    </p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#647585]">
                      {ev.description || "Open for campus registrations."}
                    </p>
                    <Link
                      href="/clubs"
                      className="mt-5 inline-flex items-center justify-center rounded-lg border border-[#2563eb] px-4 py-2 text-xs font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
                    >
                      Register Now
                    </Link>
                  </article>
                ))
              : EVENT_CATEGORIES.map((card) => (
                  <article
                    key={card.tag}
                    className="flex flex-col rounded-2xl border border-[#c3cad0]/80 bg-white p-6 shadow-sm transition hover:border-[#2563eb]/50 hover:shadow-md"
                  >
                    <p className="font-mono text-xs font-bold tracking-wider text-[#2563eb] uppercase">
                      {card.tag}
                    </p>
                    <h3 className="mt-2 text-base font-bold text-[#102a43]">
                      {card.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#647585]">
                      {card.description}
                    </p>
                    <Link
                      href={card.href}
                      className="mt-5 inline-flex items-center justify-center rounded-lg border border-[#2563eb] px-4 py-2 text-xs font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
                    >
                      {card.cta}
                    </Link>
                  </article>
                ))}
          </div>
        </section>
      </main>

      {/* Deep Navy Footer */}
      <footer className="bg-[#102a43] text-[#dbeafe]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563eb] text-xs font-bold text-white">
                MC
              </span>
              <span className="text-base font-bold text-white">
                MMMUT UniConnect
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#c3cad0]">
              Unified access to academic resources, announcements, schedules,
              and student services for the MMMUT community.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Institution
            </h3>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-[#c3cad0]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa]" aria-hidden="true" />
              <span>
                Madan Mohan Malaviya University of Technology
                <br />
                Gorakhpur, Uttar Pradesh - 273010, India
              </span>
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Our Mission
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#c3cad0]">
              Empowering students, faculty, and administrators through a secure,
              centralized digital campus platform built with modern web
              architecture.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-[#dbeafe]">
              <Link href="/dashboard" className="hover:text-white hover:underline">
                Portal
              </Link>
              <Link href="/login" className="hover:text-white hover:underline">
                Sign In
              </Link>
              <Link href="/register" className="hover:text-white hover:underline">
                Register
              </Link>
              <Link href="/api/health" className="hover:text-white hover:underline">
                System Status
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-[#c3cad0]">
            <span>© 2026 MMMUT UniConnect. Unified Digital Campus Ecosystem.</span>
            <span>Secured with Supabase Auth &amp; Row Level Security</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
