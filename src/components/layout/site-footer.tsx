import Link from "next/link";
import { GraduationCap, Users } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/70 bg-white/84 text-[#102a43] backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] px-6 pt-16 pb-10 sm:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Col 1: Logo */}
          <div className="flex items-start">
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#eef4ff] text-[#2563eb]">
                <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="text-[13px] font-bold tracking-tight text-[#102a43]">
                MMMUT UniConnect
              </span>
            </Link>
          </div>

          {/* Col 2: Contact Us */}
          <div>
            <h3 className="text-sm font-bold text-[#102a43]">Contact Us</h3>
            <p className="mt-3 text-[13px] leading-relaxed text-[#4b5563]">
              Madan Mohan Malaviya University of Technology
              <br />
              Gorakhpur, Uttar Pradesh - 273010, India
            </p>
            <p className="mt-1 text-[13px] leading-relaxed text-[#4b5563]">
              <Link
                href="/contact"
                className="hover:text-[#2563eb] hover:underline"
              >
                Helpdesk &amp; Support
              </Link>
            </p>
          </div>

          {/* Col 3: Follow Us */}
          <div>
            <h3 className="text-sm font-bold text-[#102a43]">Follow Us</h3>
            <div className="mt-3 flex items-center gap-3 text-[#4b5563]">
              <Link
                href="/clubs"
                aria-label="Clubs"
                className="transition hover:text-[#2563eb]"
              >
                <Users className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              </Link>
              <Link
                href="/notices"
                aria-label="Notices"
                className="transition hover:text-[#2563eb]"
              >
                <Users className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              </Link>
              <Link
                href="/departments"
                aria-label="Departments"
                className="transition hover:text-[#2563eb]"
              >
                <Users className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                aria-label="About"
                className="transition hover:text-[#2563eb]"
              >
                <Users className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Col 4: Our Mission */}
          <div>
            <h3 className="text-sm font-bold text-[#102a43]">Our Mission</h3>
            <p className="mt-3 text-[13px] leading-relaxed text-[#4b5563]">
              Empowering the MMMUT community through seamless digital
              connectivity, fostering academic excellence, and providing a
              centralized portal for students and faculty members alike.
            </p>
          </div>
        </div>

        {/* Thin blue horizontal rule matching Wix footer */}
        <div className="mt-14 border-t border-[#93c5fd] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#4b5563]">
            <span>© 2026 MMMUT UniConnect. All rights reserved.</span>
            <div className="flex items-center gap-6">
              <Link href="/about" className="hover:text-[#102a43]">
                Privacy Policy
              </Link>
              <Link href="/contact" className="hover:text-[#102a43]">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
