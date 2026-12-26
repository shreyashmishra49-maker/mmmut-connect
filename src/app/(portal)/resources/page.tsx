import Link from "next/link";
import { BookOpen, Download, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { listResources } from "@/features/resources/queries";
import { deleteResourceAction } from "@/features/resources/actions";
import {
  RESOURCE_TYPES,
  RESOURCE_TYPE_LABELS,
} from "@/features/resources/schemas";
import { ResourceUploadForm } from "@/features/resources/components/resource-upload-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";

export const metadata = {
  title: "Academic Resources & Notes",
};

export const dynamic = "force-dynamic";

function formatFileSize(bytes: number | null): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const canUpload = session?.role === "faculty" || session?.role === "admin";

  const { items, subjects, error } = session
    ? await listResources(type)
    : { items: [], subjects: [], error: undefined };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Academic Resources &amp; Notes
          </h1>
          <p className="text-xs text-slate-500">
            Private Supabase Storage delivery using short-lived signed download
            links.
          </p>
        </div>
      </header>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Academic Resources & Notes" />
      ) : !session ? (
        <SupabaseSetupBanner
          moduleName="Academic Resources & Notes"
          requiresAuth
        />
      ) : null}

      {canUpload ? <ResourceUploadForm subjects={subjects} /> : null}

      <div className="flex flex-wrap gap-2">
        <Link
          href="/resources"
          className={`rounded-full px-3 py-1 text-xs font-medium transition ${
            !type
              ? "bg-slate-900 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          All
        </Link>
        {RESOURCE_TYPES.map((rt) => (
          <Link
            key={rt}
            href={`/resources?type=${rt}`}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              type === rt
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {RESOURCE_TYPE_LABELS[rt]}
          </Link>
        ))}
      </div>

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load resources: {error}
        </p>
      ) : null}

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No academic resources uploaded yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const canDelete =
              session?.role === "admin" || session?.userId === item.uploaded_by;
            const sizeLabel = formatFileSize(item.file_size_bytes);

            return (
              <article
                key={item.id}
                className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {RESOURCE_TYPE_LABELS[item.resource_type]}
                    </span>
                    {item.semester_number ? (
                      <span className="text-[11px] text-slate-500">
                        Sem {item.semester_number}
                      </span>
                    ) : null}
                    {item.subjectLabel ? (
                      <span className="text-[11px] text-slate-500">
                        {item.subjectLabel}
                      </span>
                    ) : null}
                  </div>
                  <h2 className="mt-2 text-sm font-semibold text-slate-900">
                    {item.title}
                  </h2>
                  {item.description ? (
                    <p className="mt-1 text-xs text-slate-600">
                      {item.description}
                    </p>
                  ) : null}
                  <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                    {item.original_filename}
                    {sizeLabel ? ` · ${sizeLabel}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`/api/resources/${item.id}/download`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </a>
                  {canDelete ? (
                    <form action={deleteResourceAction}>
                      <input type="hidden" name="id" value={item.id} />
                      <button
                        type="submit"
                        aria-label={`Delete ${item.title}`}
                        className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </form>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
