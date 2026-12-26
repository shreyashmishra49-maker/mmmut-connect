import { GraduationCap } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { getExamPortalData } from "@/features/exams/queries";
import { toggleExamResultsPublishAction } from "@/features/exams/actions";
import { EXAM_TYPE_LABELS } from "@/features/exams/schemas";
import { ExamForm } from "@/features/exams/components/exam-form";
import { ExamResultForm } from "@/features/exams/components/exam-result-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "Examination Portal",
};

export const dynamic = "force-dynamic";

export default async function ExamsPage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const isAdmin = session?.role === "admin";
  const canEnterMarks =
    session?.role === "faculty" || session?.role === "admin";

  const { exams, schedules, results, subjects, error } = session
    ? await getExamPortalData()
    : {
        exams: [],
        schedules: [],
        results: [],
        subjects: [],
        error: undefined,
      };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-6 py-10 sm:px-10">
      <FeatureBanner
        imageSrc="/wix/lib-1.jpg"
        imageAlt="University Examination Portal"
        eyebrow="Assessments"
        icon={<GraduationCap className="h-5 w-5" aria-hidden="true" />}
        title="Examination Portal"
        description="Examination schedules, faculty mark entry, and admin-gated result publishing."
      />

      <div className="space-y-6 rounded-[24px] border border-white/80 bg-white/88 p-6 shadow-md backdrop-blur-md sm:p-8">

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Examination Portal" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Examination Portal" requiresAuth />
      ) : null}

      {canEnterMarks ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {isAdmin ? <ExamForm /> : null}
          <ExamResultForm
            exams={exams.map((e) => ({ id: e.id, title: e.title }))}
            subjects={subjects}
          />
        </div>
      ) : null}

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load examination data: {error}
        </p>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">Examinations</h2>
        {exams.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No examinations configured yet.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <ul className="divide-y divide-slate-200">
              {exams.map((exam) => (
                <li
                  key={exam.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {exam.title}
                      </p>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {EXAM_TYPE_LABELS[exam.exam_type]}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          exam.results_published
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {exam.results_published
                          ? "Results Published"
                          : "Unpublished"}
                      </span>
                    </div>
                    {exam.starts_on ? (
                      <p className="mt-0.5 font-mono text-xs text-slate-500">
                        {exam.starts_on}
                        {exam.ends_on ? ` → ${exam.ends_on}` : ""}
                      </p>
                    ) : null}
                  </div>

                  {isAdmin ? (
                    <form action={toggleExamResultsPublishAction}>
                      <input type="hidden" name="examId" value={exam.id} />
                      <input
                        type="hidden"
                        name="publish"
                        value={exam.results_published ? "false" : "true"}
                      />
                      <button
                        type="submit"
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        {exam.results_published
                          ? "Unpublish results"
                          : "Publish results"}
                      </button>
                    </form>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">Exam Schedules</h2>
        {schedules.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No exam schedules posted yet.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <ul className="divide-y divide-slate-200">
              {schedules.map((sch) => (
                <li key={sch.id} className="p-4">
                  <p className="font-mono text-xs font-semibold text-slate-800">
                    {sch.exam_date} · {sch.start_time.slice(0, 5)} –{" "}
                    {sch.end_time.slice(0, 5)}
                    {sch.room ? ` · Room ${sch.room}` : ""}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900">
                    {sch.subjectLabel}
                  </p>
                  <p className="text-xs text-slate-500">{sch.examTitle}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">Results</h2>
        {results.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            No published results available yet.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <ul className="divide-y divide-slate-200">
              {results.map((res) => (
                <li
                  key={res.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {res.subjectLabel}
                    </p>
                    <p className="text-xs text-slate-500">
                      {res.examTitle}
                      {res.remarks ? ` · ${res.remarks}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-slate-900">
                      {res.marks_obtained} / {res.max_marks}
                    </span>
                    {res.grade ? (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-800">
                        {res.grade}
                      </span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
      </div>
    </div>
  );
}
