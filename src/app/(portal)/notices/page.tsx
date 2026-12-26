import Link from "next/link";
import { Megaphone, Pin, Trash2 } from "lucide-react";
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
  title: "Notice Board",
};

export const dynamic = "force-dynamic";

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const canPublish = session?.role === "faculty" || session?.role === "admin";

  const { items, error } = session
    ? await listNotices(category)
    : { items: [], error: undefined };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
            <Megaphone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Notice Board
            </h1>
            <p className="text-xs text-slate-500">
              Official campus, academic, examination, and event announcements.
            </p>
          </div>
        </div>
      </header>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Notice Board" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Notice Board" requiresAuth />
      ) : null}

      {canPublish ? <NoticeForm canPin={session.role === "admin"} /> : null}

      <div className="flex flex-wrap gap-2">
        <Link
          href="/notices"
          className={`rounded-full px-3 py-1 text-xs font-medium transition ${
            !category
              ? "bg-slate-900 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          All
        </Link>
        {NOTICE_CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/notices?category=${cat}`}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              category === cat
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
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
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No notices published yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((notice) => {
            const canDelete =
              session?.role === "admin" || session?.userId === notice.author_id;
            return (
              <article
                key={notice.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {notice.is_pinned ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                          <Pin className="h-3 w-3" aria-hidden="true" />
                          Pinned
                        </span>
                      ) : null}
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                        {NOTICE_CATEGORY_LABELS[notice.category]}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {new Date(notice.published_at).toLocaleDateString()}
                      </span>
                    </div>
                    <h2 className="mt-2 text-sm font-semibold text-slate-900">
                      {notice.title}
                    </h2>
                  </div>

                  {canDelete ? (
                    <form action={deleteNoticeAction}>
                      <input type="hidden" name="id" value={notice.id} />
                      <button
                        type="submit"
                        aria-label={`Delete ${notice.title}`}
                        className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </form>
                  ) : null}
                </div>

                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
                  {notice.body}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
