import Link from "next/link";
import { Bell, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { listNotices } from "@/features/notices/queries";
import { deleteNoticeAction } from "@/features/notices/actions";
import { NOTICE_CATEGORY_LABELS } from "@/features/notices/schemas";
import { NoticeForm } from "@/features/notices/components/notice-form";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "Official Notice Board",
};

export const dynamic = "force-dynamic";

const DEFAULT_BENTO = [
  {
    id: "slot-1",
    category: "EXAMINATIONS",
    title: "Examination Schedules & Guidelines",
    body: "Comprehensive timetables, digital evaluation guidelines, and reporting instructions released by the Controller of Examinations appear here once published.",
    date: "Live Feed",
    featured: true,
  },
  {
    id: "slot-2",
    category: "RESEARCH",
    title: "Research Grants & Interdisciplinary Calls",
    body: "",
    date: "Live Feed",
    featured: false,
  },
  {
    id: "slot-3",
    category: "PLACEMENTS",
    title: "Campus Recruitment & Placement Notices",
    body: "",
    date: "Live Feed",
    featured: false,
  },
  {
    id: "slot-4",
    category: "HOSTEL",
    title: "Hostel Allotment & Resident Directives",
    body: "",
    date: "Live Feed",
    featured: false,
  },
  {
    id: "slot-5",
    category: "ADMISSIONS",
    title: "Document Verification & Admissions",
    body: "",
    date: "Live Feed",
    featured: false,
  },
] as const;

const DEFAULT_ARCHIVE = [
  {
    date: "ARCHIVE",
    title: "Semester Results Announcements",
    body: "Official declarations for undergraduate and postgraduate semester results published on the examination portal.",
  },
  {
    date: "ARCHIVE",
    title: "Campus Recruitment Schedules",
    body: "Archived placement session circulars and participating organization updates.",
  },
  {
    date: "ARCHIVE",
    title: "Annual Convocation Updates",
    body: "Information regarding rehearsal dates, academic regalia, and ceremony protocols.",
  },
] as const;

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const searchQuery = q?.trim().toLowerCase() ?? "";
  const session = await getCurrentSession();
  const canPublish = session?.role === "faculty" || session?.role === "admin";

  const { items: rawItems, error } = session
    ? await listNotices(category)
    : { items: [], error: undefined };

  const items = searchQuery
    ? rawItems.filter(
        (n) =>
          n.title.toLowerCase().includes(searchQuery) ||
          n.body.toLowerCase().includes(searchQuery) ||
          n.category.toLowerCase().includes(searchQuery),
      )
    : rawItems;

  const hasLive = items.length > 0;
  const featured = hasLive ? items[0] : null;
  const rightStack = hasLive ? items.slice(1, 3) : [];
  const bottomRow = hasLive ? items.slice(3, 5) : [];
  const archive = hasLive ? items.slice(5) : [];

  return (
    <div className="mx-auto max-w-[1360px] space-y-10 px-6 py-10 sm:px-10">
      <FeatureBanner
        imageSrc="/wix/about-2.jpg"
        imageAlt="Campus Announcements and Notices"
        eyebrow="Circulars"
        icon={<Bell className="h-5 w-5" aria-hidden="true" />}
        title="Official Notice Board"
        description="Stay informed with the latest official announcements, circulars, and departmental notifications from the campus portal."
      >
        <form
          action="/notices"
          method="get"
          className="mx-auto flex max-w-2xl items-center overflow-hidden rounded-full border border-white/40 bg-white/95 p-1.5 shadow-md"
        >
          <input
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search notices by title or category..."
            className="min-w-0 flex-1 bg-transparent px-5 py-2.5 text-sm text-[#102a43] placeholder:text-[#647585] focus:outline-none"
          />
          <Link
            href="/notices"
            className="shrink-0 rounded-full bg-[#2563eb] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
          >
            All Categories
          </Link>
        </form>
      </FeatureBanner>

      {canPublish ? (
        <section>
          <NoticeForm canPin={session.role === "admin"} />
        </section>
      ) : null}

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load notices: {error}
        </p>
      ) : null}

      {/* Asymmetric Bento Grid over translucent frosted backdrop */}
      <section className="rounded-[24px] border border-white/80 bg-white/86 p-6 shadow-md backdrop-blur-md sm:p-8">
        {hasLive && featured ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Large Left Featured Card */}
            <article className="flex flex-col justify-between border border-[#4b5563]/60 bg-white p-8 lg:col-span-2">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
                    {NOTICE_CATEGORY_LABELS[featured.category]}
                  </p>
                  {session?.role === "admin" ||
                  session?.userId === featured.author_id ? (
                    <form action={deleteNoticeAction}>
                      <input type="hidden" name="id" value={featured.id} />
                      <button
                        type="submit"
                        aria-label={`Delete ${featured.title}`}
                        className="text-[#647585] hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </form>
                  ) : null}
                </div>
                <h2 className="mt-3 text-2xl font-bold leading-snug text-[#102a43] sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[#4b5563]">
                  {featured.body}
                </p>
              </div>
              <div className="mt-10 flex items-center justify-between text-xs text-[#4b5563]">
                <span>
                  Date: {new Date(featured.published_at).toLocaleDateString()}
                </span>
                <span className="font-medium text-[#2563eb] underline underline-offset-4">
                  Official Circular
                </span>
              </div>
            </article>

            {/* Right Stacked 2 Cards */}
            <div className="grid gap-6">
              {rightStack.map((n) => (
                <article
                  key={n.id}
                  className="border border-[#4b5563]/60 bg-white p-6"
                >
                  <p className="text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
                    {NOTICE_CATEGORY_LABELS[n.category]}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-[#102a43]">
                    {n.title}
                  </h3>
                  <p className="mt-3 text-xs text-[#647585]">
                    {new Date(n.published_at).toLocaleDateString()}
                  </p>
                </article>
              ))}
            </div>

            {bottomRow.map((n) => (
              <article
                key={n.id}
                className="border border-[#4b5563]/60 bg-white p-6"
              >
                <p className="text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
                  {NOTICE_CATEGORY_LABELS[n.category]}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#102a43]">
                  {n.title}
                </h3>
                <p className="mt-3 text-xs text-[#647585]">
                  {new Date(n.published_at).toLocaleDateString()}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Exact Wix Bento layout before live notices are published */}
            <article className="flex flex-col justify-between border border-[#4b5563]/60 bg-white p-8 lg:col-span-2 lg:row-span-2">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
                  {DEFAULT_BENTO[0].category}
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-snug text-[#102a43] sm:text-3xl">
                  {DEFAULT_BENTO[0].title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4b5563]">
                  {DEFAULT_BENTO[0].body}
                </p>
              </div>
              <div className="mt-12 flex items-center justify-between text-xs text-[#4b5563]">
                <span>
                  {session ? "No circulars published yet" : "Sign in to load live circulars"}
                </span>
                <Link
                  href={session ? "/notices" : "/login"}
                  className="font-medium text-[#2563eb] underline underline-offset-4"
                >
                  {session ? "Refresh" : "Login Now"}
                </Link>
              </div>
            </article>

            {DEFAULT_BENTO.slice(1, 3).map((item) => (
              <article
                key={item.id}
                className="border border-[#4b5563]/60 bg-white p-6"
              >
                <p className="text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
                  {item.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#102a43]">
                  {item.title}
                </h3>
                <p className="mt-4 text-xs text-[#647585]">{item.date}</p>
              </article>
            ))}

            {DEFAULT_BENTO.slice(3, 5).map((item) => (
              <article
                key={item.id}
                className="border border-[#4b5563]/60 bg-white p-6"
              >
                <p className="text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
                  {item.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#102a43]">
                  {item.title}
                </h3>
                <p className="mt-4 text-xs text-[#647585]">{item.date}</p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Notice Archive Band */}
      <section className="rounded-[24px] border border-white/80 bg-white/86 p-8 shadow-md backdrop-blur-md sm:p-10">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#102a43] sm:text-4xl">
            Notice Archive
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#4b5563]">
            Explore the history of MMMUT academic announcements, administrative
            orders, and campus events.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {(archive.length > 0 ? archive : DEFAULT_ARCHIVE).map((entry, idx) => (
              <article
                key={"id" in entry ? entry.id : `arch-${idx}`}
                className="rounded-2xl border border-[#e5e7eb] bg-white p-7 shadow-md"
              >
                <p className="text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
                  {"published_at" in entry
                    ? new Date(entry.published_at).toLocaleDateString()
                    : entry.date}
                </p>
                <h3 className="mt-3 text-lg font-bold text-[#102a43]">
                  {entry.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4b5563]">
                  {entry.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-4 text-xs text-[#647585]">
            <span className="h-px flex-1 bg-[#60a5fa]" />
            <span>
              Displaying {archive.length > 0 ? archive.length : 0} live archived
              notice{archive.length === 1 ? "" : "s"}
            </span>
            <span className="h-px flex-1 bg-[#60a5fa]" />
          </div>
        </div>
      </section>
    </div>
  );
}
