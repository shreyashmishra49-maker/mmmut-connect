import { Bell, BookOpen, LayoutDashboard } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata = {
  title: "About Us",
};

export const dynamic = "force-dynamic";

const PILLARS = [
  {
    icon: BookOpen,
    title: "Integrated Digital Library Access",
    description:
      "Access a vast collection of academic journals, notes, syllabi, and study materials curated specifically for MMMUT departments, empowering students with the resources needed for excellence.",
  },
  {
    icon: Bell,
    title: "Real-Time Campus Notifications",
    description:
      "Stay informed with instant updates on university notices, upcoming examinations, and campus events. Our centralized feed ensures you never miss a critical academic milestone.",
  },
  {
    icon: LayoutDashboard,
    title: "Personalized Student Dashboard",
    description:
      "Manage your academic journey with a personalized dashboard. Access your timetable, track attendance, review fees, and view published academic results in one unified, secure interface.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f3f4f6] text-[#102a43]">
      <SiteHeader />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-[#001848] via-[#102a43] to-[#1a3a5c] py-16 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-xs font-bold tracking-widest text-[#93c5fd] uppercase">
              Platform Mission
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              The Story of UniConnect
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#dbeafe]/90">
              Built to unify campus services, academic resources, schedules, and
              student communications for Madan Mohan Malaviya University of
              Technology, Gorakhpur.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-2xl border border-[#c3cad0]/80 bg-white p-7 shadow-sm"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#dbeafe] text-[#2563eb]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-lg font-bold text-[#102a43]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#647585]">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
