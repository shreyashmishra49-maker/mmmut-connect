"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  AlertTriangle,
  Calendar as CalIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  Plus,
  RotateCcw,
  Trash2,
  TrendingUp,
  Users,
} from "lucide-react";
import { UP_CALENDAR_2027 } from "@/features/calendar/up-calendar-2027";

export type MarkCode = "P" | "A" | "C";

interface SubjectEntry {
  id: string;
  name: string;
}

interface SampleEvent {
  date: string; // YYYY-MM-DD
  title: string;
  kind: "fest" | "exam" | "event";
}

interface PeerEntry {
  id: string;
  label: string;
  percentage: number;
}

const STORAGE_KEY = "mmmut_uniconnect_personal_attendance_v1";

const DEFAULT_SUBJECTS: SubjectEntry[] = [
  { id: "math", name: "Engineering Mathematics" },
  { id: "dsa", name: "Data Structures & Algorithms" },
  { id: "phy", name: "Engineering Physics" },
  { id: "dld", name: "Digital Logic Design" },
  { id: "comm", name: "Technical Communication" },
];

/**
 * Anonymous sample college fests/events typical of Indian engineering colleges.
 * Explicitly labeled as sample/demo events (not official university dates).
 */
const SAMPLE_COLLEGE_EVENTS: readonly SampleEvent[] = [
  { date: "2027-02-12", title: "Sample Coding Hackathon", kind: "event" },
  { date: "2027-02-13", title: "Sample Coding Hackathon (Finals)", kind: "event" },
  { date: "2027-03-16", title: "Sample Mid-Sem Exam Week", kind: "exam" },
  { date: "2027-03-17", title: "Sample Mid-Sem Exam Week", kind: "exam" },
  { date: "2027-03-18", title: "Sample Mid-Sem Exam Week", kind: "exam" },
  { date: "2027-04-09", title: "Sample Annual Tech Fest", kind: "fest" },
  { date: "2027-04-10", title: "Sample Annual Tech Fest (Day 2)", kind: "fest" },
  { date: "2027-04-23", title: "Sample Annual Cultural Fest", kind: "fest" },
  { date: "2027-04-24", title: "Sample Annual Cultural Fest (Day 2)", kind: "fest" },
  { date: "2027-08-20", title: "Sample Freshers Orientation", kind: "event" },
  { date: "2027-09-21", title: "Sample Mid-Sem Exam Week", kind: "exam" },
  { date: "2027-09-22", title: "Sample Mid-Sem Exam Week", kind: "exam" },
  { date: "2027-10-18", title: "Sample Robotics Workshop", kind: "event" },
  { date: "2027-11-19", title: "Sample Annual Sports Meet", kind: "fest" },
  { date: "2027-11-20", title: "Sample Annual Sports Meet (Finals)", kind: "fest" },
];

/**
 * Anonymous simulated class peers for relative attendance comparison.
 * Students can edit or add classmates' self-reported percentages locally.
 */
const DEFAULT_PEERS: PeerEntry[] = [
  { id: "p1", label: "Peer A (Sample)", percentage: 92 },
  { id: "p2", label: "Peer B (Sample)", percentage: 86 },
  { id: "p3", label: "Peer C (Sample)", percentage: 79 },
  { id: "p4", label: "Peer D (Sample)", percentage: 74 },
  { id: "p5", label: "Peer E (Sample)", percentage: 68 },
  { id: "p6", label: "Peer F (Sample)", percentage: 83 },
];

const UP_HOLIDAY_MAP = new Map<string, { name: string; label: string; kind: string }>();
for (const month of UP_CALENDAR_2027) {
  for (const h of month.holidays) {
    const key = `${month.year}-${String(month.index + 1).padStart(2, "0")}-${String(h.day).padStart(2, "0")}`;
    UP_HOLIDAY_MAP.set(key, { name: h.name, label: h.label, kind: h.kind });
  }
}

const SAMPLE_EVENT_MAP = new Map<string, SampleEvent>(
  SAMPLE_COLLEGE_EVENTS.map((ev) => [ev.date, ev]),
);

function shiftIsoDate(iso: string, deltaDays: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

function getDayNotice(iso: string): {
  isSunday: boolean;
  upHoliday?: { name: string; label: string; kind: string };
  sampleEvent?: SampleEvent;
} {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return {
    isSunday: dt.getUTCDay() === 0,
    upHoliday: UP_HOLIDAY_MAP.get(iso),
    sampleEvent: SAMPLE_EVENT_MAP.get(iso),
  };
}

function calcGuidance(present: number, totalHeld: number, threshold = 0.75) {
  if (totalHeld === 0) return { label: "Mark classes to see 75% guidance", ok: true };
  const pct = present / totalHeld;
  if (pct >= threshold) {
    const canMiss = Math.floor(present / threshold - totalHeld);
    return {
      label:
        canMiss > 0
          ? `Safe: you can miss ${canMiss} class${canMiss === 1 ? "" : "es"} and stay ≥75%`
          : "Right on the 75% edge — avoid missing the next class",
      ok: true,
    };
  }
  const need = Math.ceil((threshold * totalHeld - present) / (1 - threshold));
  return {
    label: `Attend next ${need} class${need === 1 ? "" : "es"} in a row to reach 75%`,
    ok: false,
  };
}

interface PersistedState {
  subjects: SubjectEntry[];
  // records[YYYY-MM-DD][subjectId] = "P" | "A" | "C"
  records: Record<string, Record<string, MarkCode>>;
  peers: PeerEntry[];
}

const DEFAULT_PERSISTED: PersistedState = {
  subjects: DEFAULT_SUBJECTS,
  records: {},
  peers: DEFAULT_PEERS,
};

const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_PERSISTED);
const STORAGE_LISTENERS = new Set<() => void>();

function subscribeStorage(callback: () => void) {
  STORAGE_LISTENERS.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    STORAGE_LISTENERS.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getStorageSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return DEFAULT_SNAPSHOT;
}

function writePersistedState(next: PersistedState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    for (const listener of STORAGE_LISTENERS) listener();
  } catch {
    // Ignore quota errors
  }
}

export function PersonalAttendanceTracker() {
  const [selectedDate, setSelectedDate] = useState("2027-01-18");
  const [newSubject, setNewSubject] = useState("");
  const [newPeerLabel, setNewPeerLabel] = useState("");
  const [newPeerPct, setNewPeerPct] = useState("80");

  const rawSnapshot = useSyncExternalStore(
    subscribeStorage,
    getStorageSnapshot,
    getServerSnapshot,
  );

  const persisted = useMemo<PersistedState>(() => {
    try {
      const parsed = JSON.parse(rawSnapshot) as Partial<PersistedState>;
      return {
        subjects:
          Array.isArray(parsed.subjects) && parsed.subjects.length > 0
            ? parsed.subjects
            : DEFAULT_SUBJECTS,
        records:
          parsed.records && typeof parsed.records === "object"
            ? parsed.records
            : {},
        peers:
          Array.isArray(parsed.peers) && parsed.peers.length > 0
            ? parsed.peers
            : DEFAULT_PEERS,
      };
    } catch {
      return DEFAULT_PERSISTED;
    }
  }, [rawSnapshot]);

  const { subjects, records, peers } = persisted;

  const updatePersisted = (updater: (prev: PersistedState) => PersistedState) => {
    writePersistedState(updater(persisted));
  };

  const dayNotice = useMemo(() => getDayNotice(selectedDate), [selectedDate]);
  const dayMarks = records[selectedDate] ?? {};

  const setMark = (subjectId: string, code: MarkCode) => {
    updatePersisted((prev) => {
      const existingDay = { ...(prev.records[selectedDate] ?? {}) };
      if (existingDay[subjectId] === code) {
        delete existingDay[subjectId];
      } else {
        existingDay[subjectId] = code;
      }
      return { ...prev, records: { ...prev.records, [selectedDate]: existingDay } };
    });
  };

  const markAllForDay = (code: MarkCode) => {
    updatePersisted((prev) => {
      const nextDay: Record<string, MarkCode> = {};
      for (const s of prev.subjects) nextDay[s.id] = code;
      return { ...prev, records: { ...prev.records, [selectedDate]: nextDay } };
    });
  };

  const addSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newSubject.trim();
    if (!trimmed) return;
    const id = `sub-${Date.now()}`;
    updatePersisted((prev) => ({
      ...prev,
      subjects: [...prev.subjects, { id, name: trimmed }],
    }));
    setNewSubject("");
  };

  const removeSubject = (id: string) => {
    updatePersisted((prev) => ({
      ...prev,
      subjects: prev.subjects.filter((s) => s.id !== id),
    }));
  };

  const addPeer = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newPeerLabel.trim();
    const pct = Math.max(0, Math.min(100, Number(newPeerPct)));
    if (!label || Number.isNaN(pct)) return;
    updatePersisted((prev) => ({
      ...prev,
      peers: [...prev.peers, { id: `peer-${Date.now()}`, label, percentage: Math.round(pct) }],
    }));
    setNewPeerLabel("");
  };

  const removePeer = (id: string) => {
    updatePersisted((prev) => ({
      ...prev,
      peers: prev.peers.filter((p) => p.id !== id),
    }));
  };

  const resetAllData = () => {
    writePersistedState(DEFAULT_PERSISTED);
  };

  // Compute per-subject & overall stats (C = Cancelled excluded from held classes)
  const { subjectStats, overall } = useMemo(() => {
    const map = new Map<string, { P: number; A: number; C: number }>();
    for (const s of subjects) map.set(s.id, { P: 0, A: 0, C: 0 });

    for (const dayObj of Object.values(records)) {
      for (const [subId, code] of Object.entries(dayObj)) {
        const entry = map.get(subId);
        if (!entry) continue;
        entry[code] += 1;
      }
    }

    const list = subjects.map((s) => {
      const counts = map.get(s.id) ?? { P: 0, A: 0, C: 0 };
      const held = counts.P + counts.A;
      const pct = held > 0 ? Math.round((counts.P / held) * 1000) / 10 : null;
      return {
        ...s,
        ...counts,
        held,
        pct,
        guidance: calcGuidance(counts.P, held),
      };
    });

    const totP = list.reduce((sum, s) => sum + s.P, 0);
    const totA = list.reduce((sum, s) => sum + s.A, 0);
    const totC = list.reduce((sum, s) => sum + s.C, 0);
    const overallHeld = totP + totA;
    const overallPct =
      overallHeld > 0 ? Math.round((totP / overallHeld) * 1000) / 10 : null;

    return {
      subjectStats: list,
      overall: {
        P: totP,
        A: totA,
        C: totC,
        held: overallHeld,
        pct: overallPct,
        guidance: calcGuidance(totP, overallHeld),
      },
    };
  }, [subjects, records]);

  // Relative Class Attendance calculations
  const relativeStats = useMemo(() => {
    const myPct = overall.pct ?? 0;
    const cohort = [
      ...peers.map((p) => ({ ...p, isYou: false })),
      { id: "you", label: "You (Self-Tracked)", percentage: myPct, isYou: true },
    ];

    const avg =
      cohort.length > 0
        ? Math.round(
            (cohort.reduce((s, x) => s + x.percentage, 0) / cohort.length) * 10,
          ) / 10
        : 0;
    const sorted = [...cohort].sort((a, b) => b.percentage - a.percentage);
    const rank = sorted.findIndex((c) => c.isYou) + 1;
    const belowCount = sorted.filter(
      (c) => !c.isYou && c.percentage <= myPct,
    ).length;
    const percentile =
      peers.length > 0 ? Math.round((belowCount / peers.length) * 100) : 100;

    return {
      sorted,
      avg,
      diff: Math.round((myPct - avg) * 10) / 10,
      rank,
      total: sorted.length,
      highest: sorted[0]?.percentage ?? 0,
      lowest: sorted[sorted.length - 1]?.percentage ?? 0,
      percentile,
    };
  }, [peers, overall.pct]);

  return (
    <div className="space-y-8">
      {/* Unofficial Disclaimer Banner */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#bfdbfe] bg-[#eef4ff] p-4 text-xs leading-relaxed text-[#1e3a8a]">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563eb]" aria-hidden="true" />
          <p>
            <strong>Personal Unofficial Attendance Tracker:</strong> Saved
            privately in your browser (<code className="font-mono">localStorage</code>).
            This has <strong>no connection</strong> to the college&apos;s official
            attendance records. Uses the UP 2027 Calendar plus sample college
            fests/events for realistic daily marking.
          </p>
        </div>
        <button
          type="button"
          onClick={resetAllData}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#93c5fd] bg-white px-3 py-1 text-[11px] font-semibold text-[#2563eb] hover:bg-[#dbeafe]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Reset Tracker
        </button>
      </div>

      {/* Overall KPI Strip */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Your Overall %
          </p>
          <p className="mt-1 text-3xl font-bold text-[#102a43]">
            {overall.pct !== null ? `${overall.pct}%` : "—"}
          </p>
          <p className="mt-1 text-xs text-[#647585]">
            {overall.P} P · {overall.A} A · {overall.C} C (excluded)
          </p>
        </article>

        <article className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Class Average
          </p>
          <p className="mt-1 text-3xl font-bold text-[#2563eb]">
            {relativeStats.avg}%
          </p>
          <p className="mt-1 text-xs text-[#647585]">
            Across {relativeStats.total} records (incl. sample peers)
          </p>
        </article>

        <article className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            Relative Rank
          </p>
          <p className="mt-1 text-3xl font-bold text-[#102a43]">
            {overall.held > 0 ? `#${relativeStats.rank} / ${relativeStats.total}` : "—"}
          </p>
          <p className="mt-1 text-xs text-[#647585]">
            {overall.held > 0
              ? `${relativeStats.percentile}th percentile`
              : "Mark classes to rank"}
          </p>
        </article>

        <article className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-sm">
          <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
            vs. Class Average
          </p>
          <p
            className={`mt-1 text-3xl font-bold ${
              overall.held === 0
                ? "text-[#102a43]"
                : relativeStats.diff >= 0
                  ? "text-emerald-700"
                  : "text-red-600"
            }`}
          >
            {overall.held === 0
              ? "—"
              : `${relativeStats.diff >= 0 ? "+" : ""}${relativeStats.diff}%`}
          </p>
          <p className="mt-1 text-xs text-[#647585]">
            {overall.guidance.label}
          </p>
        </article>
      </section>

      {/* Daily P / A / C Marker Card */}
      <section className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e7eb] bg-[#f8fafc] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <CalIcon className="h-5 w-5 text-[#2563eb]" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-[#102a43]">
                Daily Attendance Marker (P / A / C)
              </h2>
              <p className="text-xs text-[#647585]">
                P = Present · A = Absent · C = Cancelled (not counted in %)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedDate((d) => shiftIsoDate(d, -1))}
              aria-label="Previous day"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#c3cad0] bg-white text-[#102a43] hover:bg-[#f3f4f6]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <input
              type="date"
              value={selectedDate}
              min="2027-01-01"
              max="2027-12-31"
              onChange={(e) => setSelectedDate(e.target.value)}
              className="rounded-lg border border-[#c3cad0] bg-white px-3 py-1.5 text-sm font-medium text-[#102a43] focus:border-[#2563eb] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setSelectedDate((d) => shiftIsoDate(d, 1))}
              aria-label="Next day"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#c3cad0] bg-white text-[#102a43] hover:bg-[#f3f4f6]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Calendar / Holiday / Sample Fest Notice Strip */}
        {(dayNotice.isSunday || dayNotice.upHoliday || dayNotice.sampleEvent) ? (
          <div className="flex flex-wrap gap-2 border-b border-[#e5e7eb] bg-[#fdfcf8] px-6 py-3 text-xs">
            {dayNotice.isSunday ? (
              <span className="rounded-full bg-red-50 px-3 py-1 font-semibold text-[#b85450]">
                Sunday · Weekend (typically no classes)
              </span>
            ) : null}
            {dayNotice.upHoliday ? (
              <span className="rounded-full bg-[#d9ebf7] px-3 py-1 font-semibold text-[#2a6fa3]">
                UP 2027 Holiday: {dayNotice.upHoliday.name} ({dayNotice.upHoliday.label})
              </span>
            ) : null}
            {dayNotice.sampleEvent ? (
              <span className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-800">
                {dayNotice.sampleEvent.title}
              </span>
            ) : null}
          </div>
        ) : null}

        {/* Quick Mark All Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f3f4f6] px-6 py-3 text-xs">
          <span className="font-medium text-[#647585]">
            Quick mark all subjects on {selectedDate}:
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => markAllForDay("P")}
              className="rounded-md bg-emerald-50 px-3 py-1 font-bold text-emerald-700 hover:bg-emerald-100"
            >
              All P
            </button>
            <button
              type="button"
              onClick={() => markAllForDay("A")}
              className="rounded-md bg-red-50 px-3 py-1 font-bold text-red-700 hover:bg-red-100"
            >
              All A
            </button>
            <button
              type="button"
              onClick={() => markAllForDay("C")}
              className="rounded-md bg-[#f3f4f6] px-3 py-1 font-bold text-[#4b5563] hover:bg-[#e5e7eb]"
            >
              All C
            </button>
          </div>
        </div>

        {/* Subjects Rows */}
        <ul className="divide-y divide-[#f3f4f6]">
          {subjectStats.map((sub) => {
            const currentMark = dayMarks[sub.id];
            return (
              <li
                key={sub.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-[#102a43]">
                      {sub.name}
                    </p>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        sub.pct === null
                          ? "bg-[#f3f4f6] text-[#647585]"
                          : sub.pct >= 75
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-700"
                      }`}
                    >
                      {sub.pct !== null ? `${sub.pct}%` : "No logs"}
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#647585]">
                    {sub.held > 0 ? (
                      sub.guidance.ok ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                      )
                    ) : null}
                    <span>
                      P: {sub.P} · A: {sub.A} · C: {sub.C} · {sub.guidance.label}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {(["P", "A", "C"] as const).map((code) => {
                    const active = currentMark === code;
                    const styles =
                      code === "P"
                        ? active
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50"
                        : code === "A"
                          ? active
                            ? "bg-red-600 text-white border-red-600"
                            : "bg-white text-red-700 border-red-200 hover:bg-red-50"
                          : active
                            ? "bg-[#4b5563] text-white border-[#4b5563]"
                            : "bg-white text-[#4b5563] border-[#c3cad0] hover:bg-[#f3f4f6]";
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setMark(sub.id, code)}
                        title={
                          code === "P"
                            ? "Present"
                            : code === "A"
                              ? "Absent"
                              : "Cancelled"
                        }
                        className={`h-9 w-10 rounded-lg border text-xs font-bold transition ${styles}`}
                      >
                        {code}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => removeSubject(sub.id)}
                    aria-label={`Remove ${sub.name}`}
                    className="ml-1 rounded-md p-1.5 text-[#9ca3af] hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Add Custom Subject */}
        <form
          onSubmit={addSubject}
          className="flex flex-wrap gap-2 border-t border-[#e5e7eb] bg-[#f8fafc] px-6 py-4"
        >
          <input
            type="text"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            placeholder="Add your own subject (e.g. Operating Systems Lab)..."
            className="min-w-[220px] flex-1 rounded-lg border border-[#c3cad0] bg-white px-3 py-2 text-xs text-[#102a43] focus:border-[#2563eb] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Subject
          </button>
        </form>
      </section>

      {/* Relative Class Attendance + Sample Engineering Fests Strip */}
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        {/* Relative Class Attendance Comparison */}
        <section className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-[#2563eb]" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-[#102a43]">
                  Relative Class Attendance
                </h2>
                <p className="text-xs text-[#647585]">
                  Compare your live self-tracked % against sample or manually
                  entered class peers.
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#2563eb]">
              Avg: {relativeStats.avg}% · High: {relativeStats.highest}% · Low:{" "}
              {relativeStats.lowest}%
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {relativeStats.sorted.map((entry, idx) => (
              <div key={entry.id} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-5 font-mono font-bold text-[#647585]">
                      #{idx + 1}
                    </span>
                    <span
                      className={
                        entry.isYou
                          ? "font-bold text-[#2563eb]"
                          : "font-medium text-[#102a43]"
                      }
                    >
                      {entry.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#102a43]">
                      {entry.percentage}%
                    </span>
                    {!entry.isYou ? (
                      <button
                        type="button"
                        onClick={() => removePeer(entry.id)}
                        aria-label={`Remove ${entry.label}`}
                        className="text-[#9ca3af] hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#f3f4f6]">
                  <div
                    className={`h-full rounded-full transition-all ${
                      entry.isYou
                        ? "bg-[#2563eb]"
                        : entry.percentage >= 75
                          ? "bg-emerald-400"
                          : "bg-amber-400"
                    }`}
                    style={{ width: `${Math.min(100, entry.percentage)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Add Classmate Entry */}
          <form
            onSubmit={addPeer}
            className="mt-6 flex flex-wrap gap-2 border-t border-[#f3f4f6] pt-4"
          >
            <input
              type="text"
              value={newPeerLabel}
              onChange={(e) => setNewPeerLabel(e.target.value)}
              placeholder="Classmate label (e.g. Peer G)"
              className="min-w-[160px] flex-1 rounded-lg border border-[#c3cad0] bg-white px-3 py-1.5 text-xs focus:border-[#2563eb] focus:outline-none"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={newPeerPct}
              onChange={(e) => setNewPeerPct(e.target.value)}
              aria-label="Classmate percentage"
              className="w-20 rounded-lg border border-[#c3cad0] bg-white px-2.5 py-1.5 text-xs focus:border-[#2563eb] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#2563eb] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
            >
              Add Peer
            </button>
          </form>
        </section>

        {/* Sample Engineering College Fests / Events Quick-Jump */}
        <section className="rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5">
            <Users className="h-5 w-5 text-[#2563eb]" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-[#102a43]">
                Sample College Events (2027)
              </h2>
              <p className="text-xs text-[#647585]">
                Click any date to jump &amp; mark P / A / C
              </p>
            </div>
          </div>

          <ul className="mt-4 max-h-[340px] space-y-2 overflow-y-auto pr-1">
            {SAMPLE_COLLEGE_EVENTS.map((ev) => (
              <li key={ev.date}>
                <button
                  type="button"
                  onClick={() => setSelectedDate(ev.date)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${
                    selectedDate === ev.date
                      ? "border-[#2563eb] bg-[#eef4ff]"
                      : "border-[#e5e7eb] bg-[#f8fafc] hover:border-[#93c5fd]"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[10px] font-bold text-[#2563eb]">
                      {ev.date}
                    </p>
                    <p className="font-medium text-[#102a43]">{ev.title}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${
                      ev.kind === "fest"
                        ? "bg-amber-50 text-amber-800"
                        : ev.kind === "exam"
                          ? "bg-red-50 text-red-700"
                          : "bg-[#dbeafe] text-[#2563eb]"
                    }`}
                  >
                    {ev.kind}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
