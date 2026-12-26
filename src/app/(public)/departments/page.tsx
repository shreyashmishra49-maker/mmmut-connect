import Link from "next/link";
import { Building2 } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FeatureBanner } from "@/components/layout/feature-banner";
import { SyllabusBrowser } from "@/features/departments/components/syllabus-browser";
import type { DeptBranchCode } from "@/features/departments/sample-syllabus";

export const metadata = {
  title: "Academic Departments",
};

export const dynamic = "force-dynamic";

const DEPARTMENTS: readonly {
  code: DeptBranchCode;
  img: string;
  name: string;
}[] = [
  { code: "CSE", img: "/wix/dept-cse.jpg", name: "Computer Science and Engineering" },
  { code: "IT", img: "/wix/dept-ece.jpg", name: "Information Technology" },
  { code: "ECE", img: "/wix/dept-me.jpg", name: "Electronics & Communication Engineering" },
  { code: "EE", img: "/wix/dept-it.jpg", name: "Electrical Engineering" },
  { code: "ME", img: "/wix/dept-ee.jpg", name: "Mechanical Engineering" },
  { code: "CE", img: "/wix/dept-ce.jpg", name: "Civil Engineering" },
  { code: "CHE", img: "/wix/dept-che.avif", name: "Chemical Engineering" },
] as const;

const VALID_BRANCHES: readonly string[] = DEPARTMENTS.map((d) => d.code);

export default async function DepartmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ branch?: string }>;
}) {
  const { branch } = await searchParams;
  const upper = branch?.toUpperCase() ?? "CSE";
  const initialBranch: DeptBranchCode = VALID_BRANCHES.includes(upper)
    ? (upper as DeptBranchCode)
    : "CSE";

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#102a43]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1360px] flex-1 space-y-12 px-6 py-10 sm:px-10">
        <FeatureBanner
          imageSrc="/wix/about-1.jpg"
          imageAlt="Engineering Academic Departments"
          eyebrow="Academics"
          icon={<Building2 className="h-5 w-5" aria-hidden="true" />}
          title="Academic Departments"
          description="Explore the diverse engineering disciplines, curriculum structures, and branch-wise B.Tech syllabus."
        />

        {/* 3-Column Bordered Department Cards inside frosted backdrop panel */}
        <div className="rounded-[24px] border border-white/80 bg-white/86 p-6 shadow-md backdrop-blur-md sm:p-10">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => (
              <article
                key={dept.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#c3cad0]/70 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dept.img}
                  alt={dept.name}
                  className="aspect-[4/3] w-full bg-white object-contain p-3"
                />
                <div className="flex flex-1 flex-col justify-between bg-[#f3f4f6]/90 px-6 py-5">
                  <h2 className="text-lg font-bold leading-snug text-[#102a43]">
                    {dept.name}
                  </h2>
                  <Link
                    href={`/departments?branch=${dept.code}#syllabus`}
                    className="mt-4 inline-block w-fit text-xs font-medium text-[#2563eb] underline underline-offset-4 hover:text-[#1d4ed8]"
                  >
                    View Syllabus
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Sample Reference Syllabus (Branch × Year × Semester) */}
        <div className="rounded-[24px] border border-white/80 bg-white/88 p-5 shadow-md backdrop-blur-md sm:p-8">
          <SyllabusBrowser key={initialBranch} initialBranch={initialBranch} />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
