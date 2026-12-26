import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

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
    <div className="flex min-h-screen flex-col bg-white text-[#102a43]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1360px] flex-1 px-6 py-16 sm:px-10">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-[#102a43] sm:text-5xl">
            The Story of UniConnect
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4b5563]">
            MMMUT UniConnect was established to transform the academic
            experience at Madan Mohan Malaviya University of Technology. Our
            platform bridges the coordination gap between students and faculty,
            providing a centralized hub for innovation, resource sharing, and
            modern campus communication.
          </p>
        </div>

        {/* Exact 3 Alternating Zig-Zag Rows matching Wix about-us.png */}
        <div className="mt-16 space-y-20">
          {STORY_ROWS.map((row) => (
            <section
              key={row.title}
              className="grid items-center gap-12 lg:grid-cols-2"
            >
              <div className={row.reverse ? "lg:order-2" : ""}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={row.img}
                  alt={row.title}
                  className="aspect-[16/11] w-full object-cover shadow-sm"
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
