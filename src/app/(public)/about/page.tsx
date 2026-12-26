import { Info } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "About Us",
};

export const dynamic = "force-dynamic";

const STORY_ROWS = [
  {
    img: "/wix/about-1.jpg",
    title: "Integrated Digital Library Access",
    description:
      "Access a vast collection of academic journals, e-books, and research papers curated specifically for MMMUT departments, empowering students with the resources needed for excellence.",
    reverse: false,
  },
  {
    img: "/wix/about-2.jpg",
    title: "Real-Time Campus Notifications",
    description:
      "Stay informed with instant updates on university notices, upcoming examinations, and campus events. Our centralized feed ensures you never miss a critical academic milestone.",
    reverse: true,
  },
  {
    img: "/wix/about-3.jpg",
    title: "Personalized Student Dashboard",
    description:
      "Manage your academic journey with a personalized dashboard. Access your timetable, track attendance, and view academic results in one unified, secure interface.",
    reverse: false,
  },
] as const;

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#102a43]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1360px] flex-1 space-y-12 px-6 py-10 sm:px-10">
        <FeatureBanner
          imageSrc="/backdrops/campus-main.jpg"
          imageAlt="Sunlit Indian Engineering College Campus"
          eyebrow="About"
          icon={<Info className="h-5 w-5" aria-hidden="true" />}
          title="The Story of UniConnect"
          description="MMMUT UniConnect bridges the coordination gap between students and faculty with a unified hub for innovation, resource sharing, and campus communication."
        />

        {/* 3 Alternating Zig-Zag Rows in frosted cards */}
        <div className="space-y-8">
          {STORY_ROWS.map((row) => (
            <section
              key={row.title}
              className="grid items-center gap-10 rounded-[24px] border border-white/80 bg-white/86 p-6 shadow-md backdrop-blur-md sm:p-10 lg:grid-cols-2"
            >
              <div className={row.reverse ? "lg:order-2" : ""}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={row.img}
                  alt={row.title}
                  className="aspect-[16/11] w-full rounded-2xl object-cover shadow-sm"
                />
              </div>
              <div className={row.reverse ? "lg:order-1" : ""}>
                <h2 className="text-2xl font-bold text-[#102a43]">
                  {row.title}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#4b5563]">
                  {row.description}
                </p>
              </div>
            </section>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
