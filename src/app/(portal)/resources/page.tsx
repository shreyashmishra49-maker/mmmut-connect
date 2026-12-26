import Link from "next/link";
import { Download, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { listResources } from "@/features/resources/queries";
import { deleteResourceAction } from "@/features/resources/actions";
import {
  RESOURCE_TYPES,
  RESOURCE_TYPE_LABELS,
} from "@/features/resources/schemas";
import { ResourceUploadForm } from "@/features/resources/components/resource-upload-form";
import { OpenLibraryBrowser } from "@/features/resources/components/open-library-browser";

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
    <div className="bg-white">
      {/* Exact Centered Hero & Full-Width Stacked Search matching Wix digital-library.png */}
      <section className="bg-[#f8fafc] px-6 py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-[#102a43] sm:text-5xl">
            Find Your Resources
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4b5563] sm:text-base">
            Search our extensive digital library of academic journals, research
            papers, and technical books. Explore knowledge tailored for MMMUT
            Gorakhpur students and faculty.
          </p>

          <form action="/resources" method="get" className="mt-8 space-y-3">
            {type ? <input type="hidden" name="type" value={type} /> : null}
            <input
              name="q"
              defaultValue={q ?? ""}
              placeholder="Search by title, author, or subject..."
              className="w-full border-b border-[#c3cad0] bg-transparent px-3 py-3 text-sm text-[#102a43] placeholder:text-[#9ca3af] focus:border-[#2563eb] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-[4px] bg-[#2563eb] py-3 text-sm font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              Search
            </button>
          </form>

          {/* Exact centered row of outlined blue pill buttons */}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={q ? `/resources?q=${encodeURIComponent(q)}` : "/resources"}
              className={`rounded-full border px-5 py-2 text-xs font-medium transition ${
                !type
                  ? "border-[#2563eb] bg-[#2563eb] text-white"
                  : "border-[#2563eb]/60 bg-white text-[#2563eb] hover:bg-[#eef4ff]"
              }`}
            >
              All Resources
            </Link>
            {RESOURCE_TYPES.slice(0, 4).map((rt) => (
              <Link
                key={rt}
                href={`/resources?type=${rt}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
                className={`rounded-full border px-5 py-2 text-xs font-medium transition ${
                  type === rt
                    ? "border-[#2563eb] bg-[#2563eb] text-white"
                    : "border-[#2563eb]/60 bg-white text-[#2563eb] hover:bg-[#eef4ff]"
                }`}
              >
                {RESOURCE_TYPE_LABELS[rt]}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Exact Featured Resources 2×3 Photo Grid matching Wix digital-library.png */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10">
        <h2 className="text-center text-3xl font-bold tracking-tight text-[#102a43] sm:text-4xl">
          Featured Resources
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {FEATURED_RESOURCES.map((res) => (
            <Link
              key={res.title}
              href={`/resources?type=${res.type}`}
              className="group relative overflow-hidden bg-[#f3f4f6]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={res.img}
                alt={res.title}
                className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102a43]/80 via-[#102a43]/30 to-transparent p-5 opacity-0 transition group-hover:opacity-100">
                <p className="text-base font-bold text-white">{res.title}</p>
                <p className="text-xs text-[#dbeafe]">{res.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Free Branch / Year / Semester Open-Access Textbooks & PDFs */}
      <section className="mx-auto max-w-[1360px] px-6 py-12 sm:px-10">
        <OpenLibraryBrowser />
      </section>

      {/* Functional Upload & Private Signed-URL Downloads Section */}
      <section className="mx-auto max-w-[1360px] space-y-6 px-6 pb-20 sm:px-10">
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
