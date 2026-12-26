import Link from "next/link";
import { getCurrentSession } from "@/lib/auth/session";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/resources", label: "Digital Library" },
  { href: "/notices", label: "Notices" },
  { href: "/timetable", label: "Timetable" },
  { href: "/calendar", label: "Calendar" },
  { href: "/departments", label: "Departments" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export async function SiteHeader() {
  const session = await getCurrentSession();

  return (
    <header className="sticky top-0 z-30 border-b border-[#c3cad0]/70 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3.5">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#102a43] text-xs font-bold tracking-tight text-white shadow-sm">
            MC
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight text-[#102a43]">
              MMMUT UniConnect
            </p>
            <p className="text-[11px] text-[#647585]">Digital Campus Hub</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-[13px] font-medium text-[#102a43]/80 transition hover:bg-[#dbeafe]/60 hover:text-[#102a43]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href={session ? "/dashboard" : "/login"}
            className="rounded-lg bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8] sm:text-sm"
          >
            {session ? "Portal" : "Login Now"}
          </Link>
        </div>
      </div>

      {/* Compact scrollable nav bar on smaller viewports */}
      <nav className="flex gap-1 overflow-x-auto border-t border-[#f3f4f6] px-4 py-2 xl:hidden">
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium text-[#102a43]/80 hover:bg-[#dbeafe]/60"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
