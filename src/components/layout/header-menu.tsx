"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { signOutAction } from "@/features/auth/actions";

const PRIMARY_LINKS = [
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

const PORTAL_LINKS = [
  { href: "/attendance", label: "Attendance Tracker" },
  { href: "/id-card", label: "Digital Student ID" },
  { href: "/fees", label: "Fee Dashboard" },
  { href: "/clubs", label: "Clubs & Events" },
  { href: "/holidays", label: "Holidays" },
  { href: "/exams", label: "Examination Portal" },
  { href: "/profile", label: "Profile" },
] as const;

export function HeaderMenu({
  isSignedIn,
  isAdmin,
  userEmail,
}: {
  isSignedIn: boolean;
  isAdmin: boolean;
  userEmail?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#102a43] transition hover:bg-[#f3f4f6]"
      >
        {open ? (
          <X className="h-6 w-6 stroke-[1.6]" aria-hidden="true" />
        ) : (
          <Menu className="h-6 w-6 stroke-[1.6]" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <div className="fixed inset-x-0 top-16 z-50">
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-16 bg-[#102a43]/30 backdrop-blur-[1px]"
          />

          {/* Wide multi-column dropdown panel — all categories visible at once */}
          <div className="relative z-10 max-h-[85vh] overflow-y-auto border-b border-white/70 bg-white/94 shadow-xl backdrop-blur-lg">
            <div className="mx-auto max-w-[1440px] px-6 py-7 sm:px-10">
              <div className="grid gap-8 md:grid-cols-[1.2fr_1.2fr_0.7fr]">
                {/* Column 1: Navigation (3x3 / 2-col grid so all 9 visible at once) */}
                <div>
                  <p className="pb-3 text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
                    Navigation
                  </p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
                    {PRIMARY_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-[#102a43] transition hover:bg-[#eef4ff] hover:text-[#2563eb]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Campus Services (multi-column so all 7 visible at once) */}
                <div className="border-t border-[#e5e7eb] pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                  <p className="pb-3 text-[11px] font-bold tracking-wider text-[#2563eb] uppercase">
                    Campus Services
                  </p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                    {PORTAL_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm text-[#4b5563] transition hover:bg-[#f3f4f6] hover:text-[#102a43]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                    {isAdmin ? (
                      <li>
                        <Link
                          href="/admin"
                          onClick={() => setOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#2563eb] transition hover:bg-[#eef4ff]"
                        >
                          Admin Console
                        </Link>
                      </li>
                    ) : null}
                  </ul>
                </div>

                {/* Column 3: Account Action */}
                <div className="flex flex-col justify-between border-t border-[#e5e7eb] pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                  <div>
                    <p className="pb-3 text-[11px] font-bold tracking-wider text-[#647585] uppercase">
                      Account
                    </p>
                    {isSignedIn ? (
                      <div className="space-y-3">
                        {userEmail ? (
                          <p className="truncate text-xs text-[#647585]">
                            {userEmail}
                          </p>
                        ) : null}
                        <form action={signOutAction}>
                          <button
                            type="submit"
                            className="w-full rounded-full border border-[#c3cad0] px-5 py-2.5 text-xs font-semibold text-[#102a43] transition hover:bg-[#f3f4f6]"
                          >
                            Sign Out
                          </button>
                        </form>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        <Link
                          href="/login"
                          onClick={() => setOpen(false)}
                          className="block w-full rounded-full bg-[#2563eb] px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#1d4ed8]"
                        >
                          Login Now
                        </Link>
                        <Link
                          href="/register"
                          onClick={() => setOpen(false)}
                          className="block w-full rounded-full border border-[#2563eb] px-5 py-2 text-center text-xs font-semibold text-[#2563eb] transition hover:bg-[#eef4ff]"
                        >
                          Create Account
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
