import Link from "next/link";
import { Download, Search, Trash2 } from "lucide-react";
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
  title: "Digital Library",
};

export const dynamic = "force-dynamic";

const FEATURED_COLLECTIONS = [
  { num: "01", title: "Engineering Mathematics", sub: "Advanced Academic Collection", type: "notes" },
  { num: "02", title: "Data Structures", sub: "Newly Added Manuals", type: "lab_manual" },
  { num: "03", title: "Thermodynamics", sub: "Core Academic Material", type: "notes" },
  { num: "04", title: "Digital Logic Design", sub: "Faculty Recommended", type: "syllabus" },
  { num: "05", title: "Modern Control", sub: "Digital Resource Library", type: "pyq" },
  { num: "06", title: "Communication Systems", sub: "Advanced Research Material", type: "assignment" },
] as const;

function formatFileSize(bytes: number | null): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; q?: string }>;
}) {
  const { type, q } = await searchParams;
  const searchQuery = q?.trim().toLowerCase() ?? "";
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const canUpload = session?.role === "faculty" || session?.role === "admin";

  const { items: rawItems, subjects, error } = session
    ? await listResources(type)
    : { items: [], subjects: [], error: undefined };

  const items = searchQuery
    ? rawItems.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery) ||
          (item.description ?? "").toLowerCase().includes(searchQuery) ||
          (item.subjectLabel ?? "").toLowerCase().includes(searchQuery),
      )
    : rawItems;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Navy Hero Search Band matching Wix /digital-library */}
      <section className="rounded-2xl bg-gradient-to-r from-[#001848] via-[#102a43] to-[#1a3a5c] p-6 text-white shadow-sm sm:p-8">
        <p className="text-xs font-bold tracking-widest text-[#93c5fd] uppercase">
          Digital Library
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
          Find Your Resources
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#dbeafe]/90">
          Search our digital library of lecture notes, syllabi, lab manuals, and
          previous year question papers tailored for MMMUT students and faculty.
        </p>

        <form
          action="/resources"
          method="get"
          className="mt-5 flex flex-wrap gap-2.5"
        >
          {type ? <input type="hidden" name="type" value={type} /> : null}
          <div className="relative flex-1 min-w-[220px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#647585]"
              aria-hidden="true"
            />
            <input
              name="q"
              defaultValue={q ?? ""}
              placeholder="Search Query (title, subject, or keyword)..."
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
        <SupabaseSetupBanner moduleName="Digital Library" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Digital Library" requiresAuth />
      ) : null}

      {canUpload ? <ResourceUploadForm subjects={subjects} /> : null}

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <Link
          href={q ? `/resources?q=${encodeURIComponent(q)}` : "/resources"}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            !type
              ? "bg-[#2563eb] text-white"
              : "border border-[#c3cad0] bg-white text-[#102a43] hover:bg-[#eef4ff]"
          }`}
        >
          All Resources
        </Link>
        {RESOURCE_TYPES.map((rt) => (
          <Link
            key={rt}
            href={`/resources?type=${rt}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              type === rt
                ? "bg-[#2563eb] text-white"
                : "border border-[#c3cad0] bg-white text-[#102a43] hover:bg-[#eef4ff]"
            }`}
          >
            {RESOURCE_TYPE_LABELS[rt]}
          </Link>
        ))}
      </div>

      {/* Featured Resources 01–06 grid matching Wix /digital-library */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#102a43]">
          Featured Resources
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_COLLECTIONS.map((col) => (
            <Link
              key={col.num}
              href={`/resources?type=${col.type}`}
              className="group flex items-start gap-4 rounded-2xl border border-[#c3cad0]/80 bg-white p-5 shadow-sm transition hover:border-[#2563eb]/50 hover:shadow-md"
            >
              <span className="font-mono text-2xl font-bold text-[#2563eb]/80">
                {col.num}
              </span>
              <div>
                <h3 className="text-sm font-bold text-[#102a43] group-hover:text-[#2563eb]">
                  {col.title}
                </h3>
                <p className="mt-1 text-xs text-[#647585]">{col.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load resources: {error}
        </p>
      ) : null}

      {/* Uploaded Files List (Signed URL downloads) */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#102a43]">
          Library Uploads
        </h2>
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#c3cad0] bg-white p-8 text-center text-sm text-[#647585]">
            No matching resources uploaded yet. Faculty &amp; administrators can
            upload files to the private Storage bucket once Supabase is
            connected.
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => {
              const canDelete =
                session?.role === "admin" ||
                session?.userId === item.uploaded_by;
              const sizeLabel = formatFileSize(item.file_size_bytes);

              return (
                <article
                  key={item.id}
                  className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#c3cad0]/80 bg-white p-5 shadow-sm"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#dbeafe] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563eb]">
                        {RESOURCE_TYPE_LABELS[item.resource_type]}
                      </span>
                      {item.semester_number ? (
                        <span className="text-[11px] text-[#647585]">
                          Sem {item.semester_number}
                        </span>
                      ) : null}
                      {item.subjectLabel ? (
                        <span className="text-[11px] text-[#647585]">
                          {item.subjectLabel}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-[#102a43]">
                      {item.title}
                    </h3>
                    {item.description ? (
                      <p className="mt-1 text-xs text-[#647585]">
                        {item.description}
                      </p>
                    ) : null}
                    <p className="mt-1.5 font-mono text-[11px] text-[#647585]/80">
                      {item.original_filename}
                      {sizeLabel ? ` · ${sizeLabel}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`/api/resources/${item.id}/download`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563eb] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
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
                          className="rounded-md p-1.5 text-[#647585] hover:bg-red-50 hover:text-red-600"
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
      </section>
    </div>
  );
}
