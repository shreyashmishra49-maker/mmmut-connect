"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Info } from "lucide-react";
import {
  SAMPLE_SYLLABI,
  type DeptBranchCode,
} from "@/features/departments/sample-syllabus";

const YEARS = [0, 1, 2, 3, 4] as const;

export function SyllabusBrowser({
  initialBranch = "CSE",
}: {
  initialBranch?: DeptBranchCode;
}) {
  const [branchCode, setBranchCode] = useState<DeptBranchCode>(initialBranch);
  const [year, setYear] = useState<number>(0);
  const [semester, setSemester] = useState<number>(0);

  const selectedBranch =
    SAMPLE_SYLLABI.find((b) => b.code === branchCode) ?? SAMPLE_SYLLABI[0];

  const availableSemesters =
    year === 0 ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [0, year * 2 - 1, year * 2];

  const visibleSemesters = selectedBranch.semesters.filter((sem) => {
    if (year !== 0 && sem.year !== year) return false;
    if (semester !== 0 && sem.semester !== semester) return false;
    return true;
  });

  return (
    <section id="syllabus" className="scroll-mt-24 space-y-6 pt-16">
      {/* Honest Dummy/Reference Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p>
          <strong>Sample Reference Syllabus (Demo Template):</strong> The
          curriculum below is a generic, anonymous Indian B.Tech engineering
          syllabus template organized by branch, year, and semester for preview
          purposes only. It is <strong>not</strong> official MMMUT syllabus data.
        </p>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-[#2563eb] uppercase">
            Sample Curriculum Browser
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#102a43]">
            Branch-wise B.Tech Syllabus
          </h2>
          <p className="mt-1 text-sm text-[#647585]">
            {selectedBranch.name} ({selectedBranch.code}) · Years 1–4 · Semesters 1–8
          </p>
        </div>

        <Link
          href="/resources"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#2563eb] bg-[#eef4ff] px-4 py-2 text-xs font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          Open Free Books Library
        </Link>
      </div>

      {/* Filters */}
      <div className="space-y-4 rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-5">
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Branch
          </p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_SYLLABI.map((b) => (
              <button
                key={b.code}
                type="button"
                onClick={() => setBranchCode(b.code)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  branchCode === b.code
                    ? "bg-[#2563eb] text-white"
                    : "border border-[#c3cad0] bg-white text-[#102a43] hover:border-[#2563eb] hover:text-[#2563eb]"
                }`}
              >
                {b.code}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
              Year
            </p>
            <div className="flex flex-wrap gap-2">
              {YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => {
                    setYear(y);
                    setSemester(0);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    year === y
                      ? "bg-[#2563eb] text-white"
                      : "border border-[#c3cad0] bg-white text-[#102a43] hover:border-[#2563eb] hover:text-[#2563eb]"
                  }`}
                >
                  {y === 0 ? "All Years" : `Year ${y}`}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
              Semester
            </p>
            <div className="flex flex-wrap gap-2">
              {availableSemesters.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSemester(s)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    semester === s
                      ? "bg-[#2563eb] text-white"
                      : "border border-[#c3cad0] bg-white text-[#102a43] hover:border-[#2563eb] hover:text-[#2563eb]"
                  }`}
                >
                  {s === 0 ? "All Sems" : `Sem ${s}`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Semester Syllabus Cards */}
      <div className="space-y-6">
        {visibleSemesters.map((sem) => {
          const totalCredits = sem.subjects.reduce((sum, s) => sum + s.credits, 0);
          return (
            <article
              key={`${selectedBranch.code}-s${sem.semester}`}
              className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e7eb] bg-[#f8fafc] px-6 py-4">
                <div>
                  <h3 className="text-base font-bold text-[#102a43]">
                    Year {sem.year} · Semester {sem.semester}
                  </h3>
                  <p className="text-xs text-[#647585]">
                    {selectedBranch.name} ({selectedBranch.code})
                  </p>
                </div>
                <span className="rounded-full bg-[#eef4ff] px-3 py-1 font-mono text-xs font-semibold text-[#2563eb]">
                  {totalCredits} Credits
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] divide-y divide-[#f3f4f6] text-left text-xs">
                  <thead className="bg-white text-[11px] font-semibold tracking-wider text-[#647585] uppercase">
                    <tr>
                      <th className="px-6 py-3">Code</th>
                      <th className="px-4 py-3">Subject</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Credits</th>
                      <th className="px-6 py-3">Key Topics</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f3f4f6]">
                    {sem.subjects.map((sub) => (
                      <tr key={sub.code} className="hover:bg-[#f8fafc]">
                        <td className="whitespace-nowrap px-6 py-3.5 font-mono font-semibold text-[#2563eb]">
                          {sub.code}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#102a43]">
                          {sub.title}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              sub.type === "Lab"
                                ? "bg-emerald-50 text-emerald-700"
                                : sub.type === "Project"
                                  ? "bg-amber-50 text-amber-800"
                                  : "bg-[#f3f4f6] text-[#4b5563]"
                            }`}
                          >
                            {sub.type}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 font-mono font-semibold text-[#102a43]">
                          {sub.credits}
                        </td>
                        <td className="px-6 py-3.5 text-[#4b5563]">
                          {sub.topics.join(" · ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
