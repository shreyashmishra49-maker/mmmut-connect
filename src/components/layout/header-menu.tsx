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
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#102a43] transition hover:bg-[#f3f4f6]"
      >
        <Menu className="h-6 w-6 stroke-[1.6]" aria-hidden="true" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-[#102a43]/40 backdrop-blur-[1px]"
          />

          <aside className="relative z-10 flex h-full w-full max-w-xs flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e5e7eb] px-6 py-4">
              <span className="text-sm font-bold text-[#102a43]">
                MMMUT UniConnect
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#102a43] hover:bg-[#f3f4f6]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-5">
              <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-[#647585] uppercase">
                Navigation
              </p>
              <ul className="space-y-0.5">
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

              <p className="px-3 pt-6 pb-2 text-[11px] font-semibold tracking-wider text-[#647585] uppercase">
                Campus Services
              </p>
              <ul className="space-y-0.5">
                {PORTAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-[#647585] transition hover:bg-[#f3f4f6] hover:text-[#102a43]"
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
            </nav>

            <div className="border-t border-[#e5e7eb] px-6 py-4">
              {isSignedIn ? (
                <div className="space-y-2.5">
                  {userEmail ? (
                    <p className="truncate text-xs text-[#647585]">
                      {userEmail}
                    </p>
                  ) : null}
                  <form action={signOutAction}>
                    <button
                      type="submit"
                      className="w-full rounded-full border border-[#c3cad0] px-4 py-2 text-xs font-semibold text-[#102a43] hover:bg-[#f3f4f6]"
                    >
                      Sign Out
                    </button>
                  </form>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="block w-full rounded-full bg-[#2563eb] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#1d4ed8]"
                >
                  Login Now
                </Link>
              )}
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
