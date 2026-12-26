import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { HeaderMenu } from "@/components/layout/header-menu";

export async function SiteHeader() {
  const session = await getCurrentSession();

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/82 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-10">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#eef4ff] text-[#2563eb]">
            <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="text-[13px] font-bold tracking-tight text-[#102a43]">
            MMMUT UniConnect
          </span>
        </Link>

        <HeaderMenu
          isSignedIn={Boolean(session)}
          isAdmin={session?.role === "admin"}
          userEmail={session?.email}
        />
      </div>
    </header>
  );
}
