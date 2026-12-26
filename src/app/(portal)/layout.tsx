import Link from "next/link";
import { CAMPUS_MODULES } from "@/lib/constants/modules";
import { ModuleIcon } from "@/components/layout/module-icon";

export default function PortalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="border-b border-slate-200 px-5 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-xs font-semibold text-white">
              MC
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-900">
                MMMUT Connect
              </p>
              <p className="text-[11px] text-slate-500">Portal Shell</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <Link
            href="/dashboard"
            className="block rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-900"
          >
            Overview
          </Link>
          <p className="px-3 pt-4 pb-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Modules
          </p>
          {CAMPUS_MODULES.map((mod) => (
            <Link
              key={mod.id}
              href={mod.href}
              className="flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <ModuleIcon name={mod.iconName} className="h-4 w-4 shrink-0" />
              <span className="truncate">{mod.title}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Role enforcement activates in Phase 1.
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3.5">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Campus Portal Preview
            </p>
            <p className="text-xs text-slate-500">
              Foundation layout · Ready for role-based dashboards
            </p>
          </div>
          <Link
            href="/"
            className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Home
          </Link>
        </header>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
