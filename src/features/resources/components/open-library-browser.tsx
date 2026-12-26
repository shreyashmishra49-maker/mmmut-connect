"use client";

import { useMemo, useState } from "react";
import { BookOpen, ExternalLink, RotateCcw, Search } from "lucide-react";
import {
  BRANCH_OPTIONS,
  OPEN_LIBRARY_BOOKS,
  type EngineeringBranch,
} from "@/features/resources/open-library";

const YEAR_OPTIONS = [0, 1, 2, 3, 4] as const;
const SEM_OPTIONS = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const;

export function OpenLibraryBrowser() {
  const [branch, setBranch] = useState<EngineeringBranch>("ALL");
  const [year, setYear] = useState<number>(0);
  const [semester, setSemester] = useState<number>(0);
  const [query, setQuery] = useState("");

  const availableSemesters = useMemo(() => {
    if (year === 0) return SEM_OPTIONS;
    const s1 = year * 2 - 1;
    const s2 = year * 2;
    return [0, s1, s2] as const;
  }, [year]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OPEN_LIBRARY_BOOKS.filter((book) => {
      if (branch !== "ALL" && !book.branches.includes(branch)) return false;
      if (year !== 0 && book.year !== year) return false;
      if (semester !== 0 && book.semester !== semester) return false;
      if (
        q &&
        !book.title.toLowerCase().includes(q) &&
        !book.subject.toLowerCase().includes(q) &&
        !book.author.toLowerCase().includes(q) &&
        !book.publisher.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [branch, year, semester, query]);

  const resetAll = () => {
    setBranch("ALL");
    setYear(0);
    setSemester(0);
    setQuery("");
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-widest text-[#2563eb] uppercase">
            Open-Access Textbooks &amp; Courseware
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#102a43] sm:text-3xl">
            Free Books by Branch, Year &amp; Semester
          </h2>
          <p className="mt-1 text-xs text-[#647585]">
            Legally free, open-access PDFs and official university courseware
            (OpenStax, MIT OCW, NPTEL, LibreTexts, and author-released editions).
            No pirated commercial PDFs are hosted or linked.
          </p>
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#c3cad0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#102a43] transition hover:bg-[#f3f4f6]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset Filters
        </button>
      </div>

      {/* Filter Panel */}
      <div className="space-y-4 rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-5">
        {/* Search */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#647585]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by book title, subject, author, or publisher..."
            className="w-full rounded-lg border border-[#c3cad0] bg-white py-2.5 pr-4 pl-10 text-sm text-[#102a43] placeholder:text-[#9ca3af] focus:border-[#2563eb] focus:outline-none"
          />
        </div>

        {/* Branch Pills */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Branch
          </p>
          <div className="flex flex-wrap gap-2">
            {BRANCH_OPTIONS.map((b) => (
              <button
                key={b.code}
                type="button"
                onClick={() => setBranch(b.code)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  branch === b.code
                    ? "bg-[#2563eb] text-white"
                    : "border border-[#c3cad0] bg-white text-[#102a43] hover:border-[#2563eb] hover:text-[#2563eb]"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Year + Semester Pills */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
              Year
            </p>
            <div className="flex flex-wrap gap-2">
              {YEAR_OPTIONS.map((y) => (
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
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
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

      <p className="text-xs font-medium text-[#647585]">
        Showing <span className="font-bold text-[#102a43]">{filteredBooks.length}</span>{" "}
        verified free resource{filteredBooks.length === 1 ? "" : "s"}
      </p>

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#c3cad0] bg-white p-10 text-center text-sm text-[#647585]">
          No free books match those filters. Try selecting another branch, year,
          or semester.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => (
            <article
              key={book.id}
              className="flex flex-col rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm transition hover:border-[#2563eb]/50 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563eb]">
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  Year {book.year} · Sem {book.semester}
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                  {book.format}
                </span>
              </div>

              <h3 className="mt-3 text-base font-bold leading-snug text-[#102a43]">
                {book.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#2563eb]">
                {book.subject}
              </p>
              <p className="mt-1.5 text-xs text-[#647585]">
                {book.author} · {book.publisher}
              </p>

              <div className="mt-3 flex flex-wrap gap-1">
                {book.branches.map((b) => (
                  <span
                    key={b}
                    className="rounded bg-[#f3f4f6] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#4b5563]"
                  >
                    {b}
                  </span>
                ))}
              </div>

              <a
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
              >
                Open Free Access
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
