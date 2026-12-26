import Link from "next/link";
import { Pin, Search, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { listNotices } from "@/features/notices/queries";
import { deleteNoticeAction } from "@/features/notices/actions";
import {
  NOTICE_CATEGORIES,
  NOTICE_CATEGORY_LABELS,
} from "@/features/notices/schemas";
import { NoticeForm } from "@/features/notices/components/notice-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";

export const metadata = {
  title: "Official Notice Board",
};

export const dynamic = "force-dynamic";

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const searchQuery = q?.trim().toLowerCase() ?? "";
  const supabaseReady = isSupabaseConfigured();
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

  const featuredNotice = items[0] ?? null;
  const restNotices = items.slice(1);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Navy Hero Band matching Wix /notices */}
      <section className="rounded-2xl bg-gradient-to-r from-[#001848] via-[#102a43] to-[#1a3a5c] p-6 text-white shadow-sm sm:p-8">
        <p className="text-xs font-bold tracking-widest text-[#93c5fd] uppercase">
          Announcements &amp; Circulars
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
          Official Notice Board
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#dbeafe]/90">
          Stay informed with the latest official announcements, circulars, and
          departmental notifications from MMMUT Gorakhpur.
        </p>

        {/* Search bar matching Wix /notices */}
        <form
          action="/notices"
          method="get"
          className="mt-5 flex flex-wrap gap-2.5"
        >
          {category ? (
            <input type="hidden" name="category" value={category} />
          ) : null}
          <div className="relative flex-1 min-w-[220px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#647585]"
              aria-hidden="true"
            />
            <input
              name="q"
              defaultValue={q ?? ""}
              placeholder="Search notices by title or category..."
              className="w-full rounded-lg bg-white py-2.5 pr-4 pl-10 text-sm text-[#102a43] placeholder:text-[#647585] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1d4ed8]"
          >
            Search
          </button>
        </form>
      </section>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Notice Board" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Notice Board" requiresAuth />
      ) : null}

      {canPublish ? <NoticeForm canPin={session.role === "admin"} /> : null}

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <Link
          href={q ? `/notices?q=${encodeURIComponent(q)}` : "/notices"}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            !category
              ? "bg-[#2563eb] text-white"
              : "border border-[#c3cad0] bg-white text-[#102a43] hover:bg-[#eef4ff]"
          }`}
        >
          All Categories
        </Link>
        {NOTICE_CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/notices?category=${cat}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? "bg-[#2563eb] text-white"
                : "border border-[#c3cad0] bg-white text-[#102a43] hover:bg-[#eef4ff]"
            }`}
          >
            {NOTICE_CATEGORY_LABELS[cat]}
          </Link>
        ))}
      </div>

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load notices: {error}
        </p>
      ) : null}

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#c3cad0] bg-white p-10 text-center text-sm text-[#647585]">
          No notices published yet. Official announcements will appear here once
          posted.
        </div>
      ) : (
        <>
          {/* Featured Latest Notice Spotlight */}
          {featuredNotice ? (
            <article className="rounded-2xl border border-[#2563eb]/30 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#2563eb] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-white uppercase">
                      {NOTICE_CATEGORY_LABELS[featuredNotice.category]}
                    </span>
                    {featuredNotice.is_pinned ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                        <Pin className="h-3 w-3" aria-hidden="true" />
                        Pinned
                      </span>
                    ) : null}
                    <span className="text-xs text-[#647585]">
                      Date:{" "}
                      {new Date(featuredNotice.published_at).toLocaleDateString()}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-[#102a43]">
                    {featuredNotice.title}
                  </h2>
                </div>

                {session?.role === "admin" ||
                session?.userId === featuredNotice.author_id ? (
                  <form action={deleteNoticeAction}>
                    <input type="hidden" name="id" value={featuredNotice.id} />
                    <button
                      type="submit"
                      aria-label={`Delete ${featuredNotice.title}`}
                      className="rounded-md p-1.5 text-[#647585] hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                ) : null}
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#647585]">
                {featuredNotice.body}
              </p>
            </article>
          ) : null}

          {/* Notice Archive List */}
          {restNotices.length > 0 ? (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#102a43]">
                  Notice Archive
                </h2>
                <span className="text-xs text-[#647585]">
                  Displaying {restNotices.length} archived notice
                  {restNotices.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="divide-y divide-[#f3f4f6] overflow-hidden rounded-2xl border border-[#c3cad0]/80 bg-white shadow-sm">
                {restNotices.map((notice) => {
                  const canDelete =
                    session?.role === "admin" ||
                    session?.userId === notice.author_id;
                  return (
                    <article
                      key={notice.id}
                      className="flex flex-wrap items-start justify-between gap-4 p-5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#2563eb] uppercase">
                            {new Date(notice.published_at).toLocaleDateString()}
                          </span>
                          <span className="rounded-full bg-[#dbeafe] px-2 py-0.5 text-[11px] font-semibold text-[#2563eb] uppercase">
                            {NOTICE_CATEGORY_LABELS[notice.category]}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-sm font-bold text-[#102a43]">
                          {notice.title}
                        </h3>
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-[#647585]">
                          {notice.body}
                        </p>
                      </div>
                      {canDelete ? (
                        <form action={deleteNoticeAction}>
                          <input type="hidden" name="id" value={notice.id} />
                          <button
                            type="submit"
                            aria-label={`Delete ${notice.title}`}
                            className="rounded-md p-1.5 text-[#647585] hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </form>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}
