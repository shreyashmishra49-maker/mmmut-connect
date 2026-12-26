import Link from "next/link";
import { ArrowRight, Bell, ClipboardCheck, GraduationCap, Shield, Award } from "lucide-react";
import { CAMPUS_MODULES } from "@/lib/constants/modules";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { listNotices } from "@/features/notices/queries";
import { getAttendanceDashboardData } from "@/features/attendance/queries";
import { getExamPortalData } from "@/features/exams/queries";
import { listUnifiedCalendar } from "@/features/calendar/queries";
import { ModuleIcon } from "@/components/layout/module-icon";

export const metadata = {
  title: "Dashboard",
};

export const dynamic = "force-dynamic";

const ACTIVITY_SLOTS = [
  {
    dateLabel: "LIVE",
    title: "Examination Schedules & Circulars",
    badge: "Important",
    badgeClass: "bg-red-50 text-red-700",
    href: "/exams",
  },
  {
    dateLabel: "LIVE",
    title: "Workshops & Campus Event Registrations",
    badge: "Upcoming",
    badgeClass: "bg-[#dbeafe] text-[#2563eb]",
    href: "/clubs",
  },
  {
    dateLabel: "LIVE",
    title: "Fee Deadlines & Payment Receipts",
    badge: "Deadline",
    badgeClass: "bg-amber-50 text-amber-800",
    href: "/fees",
  },
  {
    dateLabel: "LIVE",
    title: "University Notices & Announcements",
    badge: "General",
    badgeClass: "bg-[#f3f4f6] text-[#102a43]",
    href: "/notices",
  },
  {
    dateLabel: "LIVE",
    title: "Academic Holidays & Calendar Events",
    badge: "New",
    badgeClass: "bg-emerald-50 text-emerald-700",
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
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();

  const visibleModules = session
    ? CAMPUS_MODULES.filter((mod) => mod.roles.includes(session.role))
    : CAMPUS_MODULES;

  // Live KPI metrics when connected & authenticated (never fabricated!)
  let attendanceLabel = "—";
  let gpaLabel = "— / 10.0";
  let creditsLabel = "—";
  let noticeCountLabel = "—";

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

    noticeCountLabel = `${noticesRes.items.length} Active`;

    if (attendanceRes.summaries.length > 0) {
      const totalAttended = attendanceRes.summaries.reduce(
        (sum, s) => sum + s.attended,
        0,
      );
      const totalSessions = attendanceRes.summaries.reduce(
        (sum, s) => sum + s.total,
        0,
      );
      if (totalSessions > 0) {
        attendanceLabel = `${Math.round((totalAttended / totalSessions) * 100)}% Overall`;
      }
    }

    const ownResults = examsRes.results.filter(
      (r) => r.student_id === session.userId && r.max_marks > 0,
    );
    if (ownResults.length > 0) {
      const avgPct =
        ownResults.reduce((s, r) => s + r.marks_obtained / r.max_marks, 0) /
        ownResults.length;
      gpaLabel = `${(avgPct * 10).toFixed(2)} / 10.0`;
      creditsLabel = `${ownResults.length} Results`;
    }

    for (const n of noticesRes.items.slice(0, 3)) {
      activityItems.push({
        id: `n-${n.id}`,
        dateLabel: formatShortDate(n.published_at),
        title: n.title,
        badge: n.category === "urgent" ? "Important" : n.category,
        badgeClass:
          n.category === "urgent"
            ? "bg-red-50 text-red-700"
            : "bg-[#dbeafe] text-[#2563eb]",
        href: "/notices",
      });
    }

    for (const ev of calendarRes.items.slice(0, 3)) {
      activityItems.push({
        id: `c-${ev.id}`,
        dateLabel: formatShortDate(ev.date),
        title: ev.title,
        badge: ev.source === "holiday" ? "Holiday" : "Upcoming",
        badgeClass:
          ev.source === "holiday"
            ? "bg-emerald-50 text-emerald-700"
            : "bg-amber-50 text-amber-800",
        href: "/calendar",
      });
    }
  }

  const kpiCards = [
    {
      label: "Current GPA",
      value: gpaLabel,
      sub: session ? "From published exam results" : "Sign in to load",
      icon: GraduationCap,
      href: "/exams",
    },
    {
      label: "Attendance",
      value: attendanceLabel,
      sub: session ? "Across marked sessions" : "Sign in to load",
      icon: ClipboardCheck,
      href: "/attendance",
    },
    {
      label: "Earned Credits",
      value: creditsLabel,
      sub: session ? "Verified academic records" : "Sign in to load",
      icon: Award,
      href: "/exams",
    },
    {
      label: "New Notices",
      value: noticeCountLabel,
      sub: session ? "Official campus circulars" : "Sign in to load",
      icon: Bell,
      href: "/notices",
    },
  ] as const;

  const feedToRender = activityItems.length > 0 ? activityItems.slice(0, 5) : ACTIVITY_SLOTS;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Greeting Banner */}
      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#001848] via-[#102a43] to-[#1a3a5c] p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#93c5fd] uppercase">
              MMMUT UniConnect · Dashboard
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
              {session?.profile?.full_name
                ? `Welcome back, ${session.profile.full_name}`
                : "Welcome back"}
            </h1>
            <p className="mt-1.5 text-sm text-[#dbeafe]/90">
              {session
                ? `Active role: ${ROLE_LABELS[session.role]} · Live Supabase session`
                : supabaseReady
                  ? "Sign in to view your live GPA, attendance, credits, notices, and activity feed."
                  : "Preview layout matching your MMMUT UniConnect model. Connect Supabase in .env.local to populate live metrics."}
            </p>
          </div>

          {session?.role === "admin" ? (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              <Shield className="h-4 w-4" aria-hidden="true" />
              Open Admin Console
            </Link>
          ) : !session ? (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              Login Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </section>

      {/* Exact 4-Column KPI Row matching Wix Dashboard */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              href={kpi.href}
              className="group rounded-2xl border border-[#c3cad0]/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#2563eb]/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-wider text-[#647585] uppercase">
                  {kpi.label}
                </p>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#dbeafe] text-[#2563eb] transition group-hover:bg-[#2563eb] group-hover:text-white">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold tracking-tight text-[#102a43]">
                {kpi.value}
              </p>
              <p className="mt-1 text-xs text-[#647585]">{kpi.sub}</p>
            </Link>
          );
        })}
      </section>

      {/* Campus Activity Feed (Exact Wix Date-Badge + Title + Tag Layout) */}
      <section className="overflow-hidden rounded-2xl border border-[#c3cad0]/80 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#f3f4f6] px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-[#102a43]">
              Campus Activity Feed
            </h2>
            <p className="text-xs text-[#647585]">
              {activityItems.length > 0
                ? "Latest notices, exams, events, and holidays."
                : "Connect Supabase to stream real-time campus announcements and deadlines."}
            </p>
          </div>
          <Link
            href="/notices"
            className="text-xs font-semibold text-[#2563eb] hover:text-[#1d4ed8]"
          >
            View All
          </Link>
        </div>

        <ul className="divide-y divide-[#f3f4f6]">
          {feedToRender.map((item, idx) => (
            <li key={"id" in item ? item.id : `slot-${idx}`}>
              <Link
                href={item.href}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 transition hover:bg-[#eef4ff]/60"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex w-16 shrink-0 items-center justify-center rounded-lg bg-[#102a43] px-2 py-1.5 font-mono text-[11px] font-bold text-white">
                    {item.dateLabel}
                  </span>
                  <span className="text-sm font-semibold text-[#102a43]">
                    {item.title}
                  </span>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${item.badgeClass}`}
                >
                  {item.badge}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Complete 10-Module Quick Access Grid */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#102a43]">
          All Campus Modules
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleModules.map((mod) => (
            <Link
              key={mod.id}
              href={mod.href}
              id={mod.id}
              className="group flex scroll-mt-6 flex-col rounded-2xl border border-[#c3cad0]/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#2563eb]/50 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#dbeafe] text-[#2563eb] transition group-hover:bg-[#2563eb] group-hover:text-white">
                  <ModuleIcon name={mod.iconName} className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  Ready
                </span>
              </div>

              <h3 className="mt-4 text-sm font-bold text-[#102a43] group-hover:text-[#2563eb]">
                {mod.title}
              </h3>
              <p className="mt-1 flex-1 text-xs leading-relaxed text-[#647585]">
                {mod.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f3f4f6] pt-3">
                <div className="flex flex-wrap gap-1">
                  {mod.roles.map((role) => (
                    <span
                      key={role}
                      className="rounded bg-[#f3f4f6] px-2 py-0.5 text-[10px] font-medium text-[#647585]"
                    >
                      {ROLE_LABELS[role]}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb]">
                  Open
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
