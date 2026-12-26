import { AlertTriangle, ClipboardCheck, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { getAttendanceDashboardData } from "@/features/attendance/queries";
import { deleteAttendanceSessionAction } from "@/features/attendance/actions";
import { MIN_ATTENDANCE_THRESHOLD } from "@/features/attendance/schemas";
import { AttendanceSessionForm } from "@/features/attendance/components/attendance-session-form";
import { AttendanceRecordForm } from "@/features/attendance/components/attendance-record-form";
import { PersonalAttendanceTracker } from "@/features/attendance/components/personal-attendance-tracker";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "Attendance Tracker",
};

export const dynamic = "force-dynamic";

export default async function AttendancePage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const canManage = session?.role === "faculty" || session?.role === "admin";

  const { summaries, sessions, sections, subjects, error } = session
    ? await getAttendanceDashboardData(session.userId)
    : {
        summaries: [],
        sessions: [],
        sections: [],
        subjects: [],
        error: undefined,
      };

  const sessionOptions = sessions.map((s) => ({
    id: s.id,
    label: `${s.session_date} · ${s.subjectLabel} (${s.sectionLabel})`,
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-10 sm:px-10">
      <FeatureBanner
        imageSrc="/backdrops/bg-classroom.jpg"
        imageAlt="Modern Engineering Lecture Hall"
        eyebrow="Attendance"
        icon={<ClipboardCheck className="h-5 w-5" aria-hidden="true" />}
        title="Attendance Tracker"
        description="Private daily P / A / C self-tracker with relative class attendance comparison — completely separate from official college records."
      />

      {/* Personal Unofficial Daily P/A/C Marker + Relative Class Attendance */}
      <div className="rounded-[24px] border border-white/80 bg-white/88 p-5 shadow-md backdrop-blur-md sm:p-8">
        <PersonalAttendanceTracker />
      </div>

      {/* Official Faculty/Admin Supabase Attendance Section */}
      <section className="space-y-6 rounded-[24px] border border-white/80 bg-white/88 p-6 shadow-md backdrop-blur-md sm:p-8">
        <div>
          <h2 className="text-xl font-bold text-[#102a43]">
            Official Faculty / Admin Attendance (Supabase)
          </h2>
          <p className="text-xs text-[#647585]">
            Separate authenticated database section with shortage alerts below{" "}
            {MIN_ATTENDANCE_THRESHOLD}%.
          </p>
        </div>

        {!supabaseReady ? (
          <SupabaseSetupBanner moduleName="Official Attendance Records" />
        ) : !session ? (
          <SupabaseSetupBanner
            moduleName="Official Attendance Records"
            requiresAuth
          />
        ) : null}

        {canManage ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <AttendanceSessionForm sections={sections} subjects={subjects} />
            <AttendanceRecordForm sessions={sessionOptions} />
          </div>
        ) : null}

        {error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
            Could not load official attendance data: {error}
          </p>
        ) : null}

        {session ? (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#102a43]">
              Your Official Subject Attendance Summary
            </h3>
            {summaries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#c3cad0] bg-[#f8fafc] p-6 text-center text-sm text-[#647585]">
                No official attendance records logged for your account yet.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {summaries.map((item) => {
                  const isLow = item.percentage < MIN_ATTENDANCE_THRESHOLD;
                  return (
                    <article
                      key={item.subjectId}
                      className="rounded-xl border border-[#e5e7eb] bg-white p-5"
                    >
                      <p className="text-xs font-medium text-[#4b5563]">
                        {item.subjectLabel}
                      </p>
                      <div className="mt-2 flex items-baseline justify-between gap-2">
                        <span className="text-2xl font-semibold text-[#102a43]">
                          {item.percentage}%
                        </span>
                        <span className="text-xs text-[#647585]">
                          {item.attended} / {item.total} sessions
                        </span>
                      </div>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#f3f4f6]">
                        <div
                          className={`h-full rounded-full ${
                            isLow ? "bg-amber-500" : "bg-emerald-600"
                          }`}
                          style={{ width: `${Math.min(100, item.percentage)}%` }}
                        />
                      </div>
                      {isLow ? (
                        <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-amber-700">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          Below {MIN_ATTENDANCE_THRESHOLD}% threshold
                        </p>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : null}

        {sessions.length > 0 ? (
          <div className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white">
            <ul className="divide-y divide-[#e5e7eb]">
              {sessions.map((s) => {
                const canDelete =
                  session?.role === "admin" || session?.userId === s.faculty_id;
                return (
                  <li
                    key={s.id}
                    className="flex items-start justify-between gap-4 p-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#102a43]">
                          {s.session_date}
                          {s.start_time ? ` · ${s.start_time.slice(0, 5)}` : ""}
                        </span>
                        <span className="rounded-full bg-[#eef4ff] px-2 py-0.5 text-[11px] font-medium text-[#2563eb]">
                          {s.sectionLabel}
                        </span>
                        <span className="text-[11px] text-[#647585]">
                          {s.recordCount} marked
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#102a43]">
                        {s.subjectLabel}
                      </p>
                      {s.topic ? (
                        <p className="mt-0.5 text-xs text-[#647585]">{s.topic}</p>
                      ) : null}
                    </div>

                    {canDelete ? (
                      <form action={deleteAttendanceSessionAction}>
                        <input type="hidden" name="id" value={s.id} />
                        <button
                          type="submit"
                          aria-label={`Delete session on ${s.session_date}`}
                          className="rounded-md p-1.5 text-[#647585] hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </form>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </section>
    </div>
  );
}
