import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata = {
  title: "Academic Departments",
};

export const dynamic = "force-dynamic";

const DEPARTMENTS = [
  {
    code: "CSE",
    name: "Computer Science and Engineering",
    description:
      "Computing fundamentals, software systems, algorithms, AI, and distributed technologies.",
  },
  {
    code: "IT",
    name: "Information Technology",
    description:
      "Information systems, web engineering, cybersecurity, networking, and data management.",
  },
  {
    code: "ECE",
    name: "Electronics & Communication Engineering",
    description:
      "Digital electronics, VLSI, communication systems, signal processing, and embedded design.",
  },
  {
    code: "EE",
    name: "Electrical Engineering",
    description:
      "Power systems, control engineering, electrical machines, and renewable energy technologies.",
  },
  {
    code: "ME",
    name: "Mechanical Engineering",
    description:
      "Thermodynamics, manufacturing, robotics, fluid mechanics, and structural design.",
  },
  {
    code: "CE",
    name: "Civil Engineering",
    description:
      "Structural engineering, transportation, geotechnical systems, and environmental infrastructure.",
  },
  {
    code: "CHE",
    name: "Chemical Engineering",
    description:
      "Process engineering, reaction kinetics, materials science, and sustainable industrial design.",
  },
] as const;

export default function DepartmentsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f3f4f6] text-[#102a43]">
      <SiteHeader />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-[#001848] via-[#102a43] to-[#1a3a5c] py-16 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-xs font-bold tracking-widest text-[#93c5fd] uppercase">
              MMMUT Gorakhpur
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Academic Departments
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#dbeafe]/90">
              Explore the diverse academic disciplines at Madan Mohan Malaviya
              University of Technology, where innovation meets excellence in
              engineering and technology.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => (
              <article
                key={dept.code}
                className="group flex flex-col rounded-2xl border border-[#c3cad0]/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#2563eb]/50 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#dbeafe] text-[#2563eb] transition group-hover:bg-[#2563eb] group-hover:text-white">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[#f3f4f6] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#102a43]">
                    {dept.code}
                  </span>
                </div>
                <h2 className="mt-4 text-base font-bold text-[#102a43]">
                  {dept.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#647585]">
                  {dept.description}
                </p>
                <Link
                  href="/timetable"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8]"
                >
                  View Dept Schedule
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
