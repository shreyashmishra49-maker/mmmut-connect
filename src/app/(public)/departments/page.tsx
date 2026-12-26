import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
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
    <div className="flex min-h-screen flex-col bg-white text-[#102a43]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1360px] flex-1 px-6 py-16 sm:px-10">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-[#102a43] sm:text-5xl">
            Academic Departments
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4b5563]">
            Explore the diverse academic disciplines at Madan Mohan Malaviya
            University of Technology, where innovation meets excellence in
            engineering and technology.
          </p>
        </div>

        {/* Exact 3-Column Bordered Department Cards matching Wix departments.png */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((dept) => (
            <article
              key={dept.name}
              className="flex flex-col overflow-hidden border border-[#647585]/60 bg-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dept.img}
                alt={dept.name}
                className="aspect-[4/3] w-full bg-white object-contain p-3"
              />
              <div className="flex flex-1 flex-col justify-between bg-[#f3f4f6] px-6 py-5">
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

        {/* Sample Reference Syllabus (Branch × Year × Semester) */}
        <SyllabusBrowser key={initialBranch} initialBranch={initialBranch} />
      </main>

      <SiteFooter />
    </div>
  );
}
