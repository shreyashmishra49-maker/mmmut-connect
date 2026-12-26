import Link from "next/link";
import { BookOpen, Download, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { listResources } from "@/features/resources/queries";
import { deleteResourceAction } from "@/features/resources/actions";
import {
  RESOURCE_TYPES,
  RESOURCE_TYPE_LABELS,
} from "@/features/resources/schemas";
import { ResourceUploadForm } from "@/features/resources/components/resource-upload-form";
import { OpenLibraryBrowser } from "@/features/resources/components/open-library-browser";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "Digital Library",
};

export const dynamic = "force-dynamic";

const FEATURED_RESOURCES = [
  { img: "/wix/lib-1.jpg", title: "Engineering Mathematics", sub: "Advanced Academic Collection", type: "notes" },
  { img: "/wix/lib-2.jpg", title: "Data Structures", sub: "Newly Added Manuals", type: "lab_manual" },
  { img: "/wix/lib-3.jpg", title: "Thermodynamics", sub: "Core Academic Material", type: "notes" },
  { img: "/wix/lib-4.jpg", title: "Digital Logic Design", sub: "Faculty Recommended", type: "syllabus" },
  { img: "/wix/lib-5.jpg", title: "Modern Control", sub: "Digital Resource Library", type: "pyq" },
  { img: "/wix/lib-6.jpg", title: "Communication Systems", sub: "Advanced Research Material", type: "assignment" },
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
    <div className="mx-auto max-w-[1360px] space-y-12 px-6 py-10 sm:px-10">
      {/* Library Interior Hero Backdrop Banner */}
      <FeatureBanner
        imageSrc="/backdrops/bg-library.jpg"
        imageAlt="University Central Library Interior"
        eyebrow="Digital Library"
        icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}
        title="Find Your Resources"
        description="Search our extensive digital library of open-access engineering textbooks, academic notes, manuals, and study materials."
      >
        <form action="/resources" method="get" className="mx-auto max-w-2xl space-y-3">
          {type ? <input type="hidden" name="type" value={type} /> : null}
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              name="q"
              defaultValue={q ?? ""}
              placeholder="Search by title, author, or subject..."
              className="flex-1 rounded-full border border-white/40 bg-white/95 px-5 py-3 text-sm text-[#102a43] placeholder:text-[#647585] shadow-md focus:border-[#2563eb] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#2563eb] px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#1d4ed8]"
            >
              Search
            </button>
          </div>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link
            href={q ? `/resources?q=${encodeURIComponent(q)}` : "/resources"}
            className={`rounded-full border px-5 py-2 text-xs font-semibold backdrop-blur-sm transition ${
              !type
                ? "border-[#2563eb] bg-[#2563eb] text-white"
                : "border-white/50 bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            All Resources
          </Link>
          {RESOURCE_TYPES.slice(0, 4).map((rt) => (
            <Link
              key={rt}
              href={`/resources?type=${rt}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
              className={`rounded-full border px-5 py-2 text-xs font-semibold backdrop-blur-sm transition ${
                type === rt
                  ? "border-[#2563eb] bg-[#2563eb] text-white"
                  : "border-white/50 bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              {RESOURCE_TYPE_LABELS[rt]}
            </Link>
          ))}
        </div>
      </FeatureBanner>

      {/* Featured Resources 2×3 Photo Grid */}
      <section className="rounded-[24px] border border-white/80 bg-white/86 p-8 shadow-md backdrop-blur-md sm:p-10">
        <h2 className="text-center text-3xl font-bold tracking-tight text-[#102a43] sm:text-4xl">
          Featured Resources
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {FEATURED_RESOURCES.map((res) => (
            <Link
              key={res.title}
              href={`/resources?type=${res.type}`}
              className="group relative overflow-hidden rounded-2xl bg-[#f3f4f6] shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={res.img}
                alt={res.title}
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102a43]/88 via-[#102a43]/42 to-transparent p-5">
                <p className="text-base font-bold text-white">{res.title}</p>
                <p className="text-xs text-[#dbeafe]">{res.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Free Branch / Year / Semester Open-Access Textbooks & PDFs */}
      <section className="rounded-[24px] border border-white/80 bg-white/88 p-6 shadow-md backdrop-blur-md sm:p-10">
        <OpenLibraryBrowser />
      </section>

      {/* Functional Upload & Private Signed-URL Downloads Section */}
      <section className="space-y-6 pb-8">
        {canUpload ? <ResourceUploadForm subjects={subjects} /> : null}

        {error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
            Could not load resources: {error}
          </p>
        ) : null}

        {items.length > 0 ? (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#102a43]">Library Uploads</h2>
            {items.map((item) => {
              const canDelete =
                session?.role === "admin" || session?.userId === item.uploaded_by;
              const sizeLabel = formatFileSize(item.file_size_bytes);
              return (
                <article
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5e7eb] py-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#2563eb] uppercase">
                      {RESOURCE_TYPE_LABELS[item.resource_type]}
                      {item.semester_number ? ` · Sem ${item.semester_number}` : ""}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-[#102a43]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#647585]">
                      {item.original_filename}
                      {sizeLabel ? ` · ${sizeLabel}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`/api/resources/${item.id}/download`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#2563eb] px-4 py-1.5 text-xs font-semibold text-[#2563eb] hover:bg-[#2563eb] hover:text-white"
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
                          className="p-1.5 text-[#647585] hover:text-red-600"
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
        ) : null}
      </section>
    </div>
  );
}
