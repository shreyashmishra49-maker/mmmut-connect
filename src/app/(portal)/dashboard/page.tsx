import Link from "next/link";
import { CAMPUS_MODULES } from "@/lib/constants/modules";
import { getCurrentSession } from "@/lib/auth/session";
import { listNotices } from "@/features/notices/queries";
import { getAttendanceDashboardData } from "@/features/attendance/queries";
import { getExamPortalData } from "@/features/exams/queries";
import { listUnifiedCalendar } from "@/features/calendar/queries";

export const metadata = {
  title: "Dashboard",
};

export const dynamic = "force-dynamic";

const ACTIVITY_SLOTS = [
  {
    dateLabel: "LIVE",
    title: "Mid-Semester & Exam Schedules",
    badge: "IMPORTANT",
    badgeClass: "bg-[#dbeafe] text-[#1d4ed8]",
    href: "/exams",
  },
  {
    dateLabel: "LIVE",
    title: "Workshop & Event Registrations",
    badge: "UPCOMING",
    badgeClass: "bg-[#f3f4f6] text-[#374151]",
    href: "/clubs",
  },
  {
    dateLabel: "LIVE",
    title: "Fee Deadlines & Payment Receipts",
    badge: "DEADLINE",
    badgeClass: "bg-[#e0edff] text-[#2563eb]",
    href: "/fees",
  },
  {
    dateLabel: "LIVE",
    title: "Official Campus Notices & Circulars",
    badge: "GENERAL",
    badgeClass: "bg-[#f3f4f6] text-[#4b5563]",
    href: "/notices",
  },
  {
    dateLabel: "LIVE",
    title: "Academic Holidays & Planning Feed",
    badge: "NEW",
    badgeClass: "bg-[#dbeafe] text-[#2563eb]",
    href: "/calendar",
  },
] as const;

function formatShortDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate.slice(0, 6).toUpperCase();
  return d
    .toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
    .toUpperCase();
}

export default async function DashboardPage() {
  const session = await getCurrentSession();

  // Live metrics from Supabase when authenticated (never fabricated values)
  let gpaValue = "— / 10.0";
  let attendanceValue = "—";
  let creditsValue = "—";
  let noticesValue = "0 Active";

  const activityItems: {
    id: string;
    dateLabel: string;
    title: string;
    badge: string;
    badgeClass: string;
    href: string;
  }[] = [];

  if (session) {
    const [noticesRes, attendanceRes, examsRes, calendarRes] = await Promise.all([
      listNotices(),
      getAttendanceDashboardData(session.userId),
      getExamPortalData(),
      listUnifiedCalendar(session.userId, session.role === "admin"),
    ]);

    noticesValue = `${noticesRes.items.length} Active`;

    if (attendanceRes.summaries.length > 0) {
      const attended = attendanceRes.summaries.reduce((s, x) => s + x.attended, 0);
      const total = attendanceRes.summaries.reduce((s, x) => s + x.total, 0);
      if (total > 0) {
        attendanceValue = `${Math.round((attended / total) * 100)}% Overall`;
      }
    }

    const ownResults = examsRes.results.filter(
      (r) => r.student_id === session.userId && r.max_marks > 0,
    );
    if (ownResults.length > 0) {
      const avg =
        ownResults.reduce((s, r) => s + r.marks_obtained / r.max_marks, 0) /
        ownResults.length;
      gpaValue = `${(avg * 10).toFixed(2)} / 10.0`;
      creditsValue = `${ownResults.length} Results`;
    }

    for (const n of noticesRes.items.slice(0, 3)) {
      activityItems.push({
        id: `n-${n.id}`,
        dateLabel: formatShortDate(n.published_at),
        title: n.title,
        badge: (n.category === "urgent" ? "IMPORTANT" : n.category.toUpperCase()),
        badgeClass:
          n.category === "urgent"
            ? "bg-[#dbeafe] text-[#1d4ed8]"
            : "bg-[#f3f4f6] text-[#374151]",
        href: "/notices",
      });
    }

    for (const ev of calendarRes.items.slice(0, 3)) {
      activityItems.push({
        id: `c-${ev.id}`,
        dateLabel: formatShortDate(ev.date),
        title: ev.title,
        badge: ev.source === "holiday" ? "HOLIDAY" : "UPCOMING",
        badgeClass: "bg-[#e0edff] text-[#2563eb]",
        href: "/calendar",
      });
    }
  } else {
    noticesValue = "Sign in";
    attendanceValue = "Sign in";
    creditsValue = "Sign in";
  }

  const feedToRender =
    activityItems.length > 0 ? activityItems.slice(0, 5) : ACTIVITY_SLOTS;

  const visibleModules = session
    ? CAMPUS_MODULES.filter((m) => m.roles.includes(session.role))
    : CAMPUS_MODULES;

  return (
    <div className="mx-auto max-w-[1360px] space-y-12 px-6 py-10 sm:px-10 sm:py-14">
      {/* 2-Column Split Hero over frosted glass card */}
      <section className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white/84 p-8 shadow-xl backdrop-blur-md sm:p-12">
        {/* Subtle campus accent photo inside dashboard hero */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/backdrops/bg-campus-courtyard.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-14"
        />
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <span className="inline-flex rounded-full bg-[#eef4ff] px-3 py-1 text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
            Student Portal Overview
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#102a43] sm:text-5xl">
            {session?.profile?.full_name
              ? `Welcome back, ${session.profile.full_name}`
              : "Welcome back"}
          </h1>

          {/* 2×2 KPI Grid */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:max-w-lg">
            <div className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-sm">
              <p className="text-[11px] font-medium tracking-wider text-[#647585] uppercase">
                Current GPA
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[#102a43]">
                {gpaValue}
              </p>
            </div>
            <div className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-sm">
              <p className="text-[11px] font-medium tracking-wider text-[#647585] uppercase">
                Attendance
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[#102a43]">
                {attendanceValue}
              </p>
            </div>
            <div className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-sm">
              <p className="text-[11px] font-medium tracking-wider text-[#647585] uppercase">
                Earned Credits
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[#102a43]">
                {creditsValue}
              </p>
            </div>
            <div className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-sm">
              <p className="text-[11px] font-medium tracking-wider text-[#647585] uppercase">
                New Notices
              </p>
              <p className="mt-1.5 text-2xl font-bold text-[#102a43]">
                {noticesValue}
              </p>
            </div>
          </div>

          {!session ? (
            <div className="mt-8">
              <Link
                href="/login"
                className="inline-flex rounded-full bg-[#2563eb] px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#1d4ed8]"
              >
                Login Now
              </Link>
            </div>
          ) : null}
        </div>

        <div className="flex justify-center lg:justify-end">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/wix/dash-student.jpg"
            alt="MMMUT Campus Student"
            className="aspect-[3/4] w-full max-w-[340px] rounded-[24px] object-cover shadow-2xl ring-4 ring-white/80"
          />
        </div>
        </div>
      </section>

      {/* Campus Activity Feed */}
      <section className="rounded-[24px] border border-white/80 bg-white/86 p-8 shadow-md backdrop-blur-md sm:p-10">
        <h2 className="text-3xl font-bold tracking-tight text-[#102a43] sm:text-4xl">
          Campus Activity Feed
        </h2>

        <div className="mt-8 border-t border-[#4b5563]/35">
          {feedToRender.map((item, idx) => (
            <Link
              key={"id" in item ? item.id : `slot-${idx}`}
              href={item.href}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-[#4b5563]/25 py-5 transition hover:bg-[#eef4ff]/60 sm:px-3"
            >
              <div className="flex items-center gap-8 sm:gap-14">
                <span className="w-16 shrink-0 text-sm font-bold tracking-wide text-[#2563eb] uppercase">
                  {item.dateLabel}
                </span>
                <span className="text-sm font-bold text-[#102a43] sm:text-base">
                  {item.title}
                </span>
              </div>

              <span
                className={`rounded-full px-3.5 py-1 text-[10px] font-semibold tracking-wider uppercase ${item.badgeClass}`}
              >
                {item.badge}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick-Links Strip for All Portal Modules */}
      <section className="rounded-[24px] border border-white/80 bg-white/86 p-6 shadow-md backdrop-blur-md sm:p-8">
        <p className="text-xs font-semibold tracking-wider text-[#647585] uppercase">
          Portal Services
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {visibleModules.map((mod) => (
            <Link
              key={mod.id}
              href={mod.href}
              className="rounded-full border border-[#c3cad0] bg-white/95 px-4 py-1.5 text-xs font-medium text-[#102a43] transition hover:border-[#2563eb] hover:bg-[#eef4ff] hover:text-[#2563eb]"
            >
              {mod.title}
            </Link>
          ))}
          {session?.role === "admin" ? (
            <Link
              href="/admin"
              className="rounded-full border border-[#2563eb] bg-[#eef4ff] px-4 py-1.5 text-xs font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
            >
              Admin Console
            </Link>
          ) : null}
        </div>
      </section>
    </div>
  );
}
