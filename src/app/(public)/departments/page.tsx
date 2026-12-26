import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata = {
  title: "Academic Departments",
};

export const dynamic = "force-dynamic";

const DEPARTMENTS = [
  { img: "/wix/dept-cse.jpg", name: "Computer Science and Engineering" },
  { img: "/wix/dept-ece.jpg", name: "Information Technology" },
  { img: "/wix/dept-me.jpg", name: "Electronics & Communication Engineering" },
  { img: "/wix/dept-it.jpg", name: "Electrical Engineering" },
  { img: "/wix/dept-ee.jpg", name: "Mechanical Engineering" },
  { img: "/wix/dept-ce.jpg", name: "Civil Engineering" },
  { img: "/wix/dept-che.avif", name: "Chemical Engineering" },
] as const;

export default function DepartmentsPage() {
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
                className="aspect-[4/3] w-full object-contain bg-white p-3"
              />
              <div className="flex flex-1 flex-col justify-between bg-[#f3f4f6] px-6 py-5">
                <h2 className="text-lg font-bold leading-snug text-[#102a43]">
                  {dept.name}
                </h2>
                <Link
                  href="/timetable"
                  className="mt-4 inline-block w-fit text-xs font-medium text-[#2563eb] underline underline-offset-4 hover:text-[#1d4ed8]"
                >
                  View Dept
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
