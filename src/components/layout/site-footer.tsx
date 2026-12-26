import Link from "next/link";
import { MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#102a43] text-[#dbeafe]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563eb] text-xs font-bold text-white">
              MC
            </span>
            <span className="text-base font-bold text-white">
              MMMUT UniConnect
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#c3cad0]">
            Digital Campus Hub — unified access to resources, announcements, and
            academic tools for the MMMUT community.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">
            Contact Us
          </h3>
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-[#c3cad0]">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa]"
              aria-hidden="true"
            />
            <span>
              Madan Mohan Malaviya University of Technology
              <br />
              Gorakhpur, Uttar Pradesh - 273010, India
            </span>
          </p>
          <p className="mt-3 text-xs text-[#c3cad0]/80">
            Configure official helpdesk email &amp; phone from university
            records before public launch.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">
            Our Mission
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-[#c3cad0]">
            Empowering the MMMUT community through seamless digital
            connectivity, fostering academic excellence, and providing a
            centralized portal for students and faculty members alike.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-[#dbeafe]">
            <Link href="/departments" className="hover:text-white hover:underline">
              Departments
            </Link>
            <Link href="/about" className="hover:text-white hover:underline">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-white hover:underline">
              Helpdesk
            </Link>
            <Link href="/api/health" className="hover:text-white hover:underline">
              System Status
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-[#c3cad0]">
          <span>© 2026 MMMUT UniConnect. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/about" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
