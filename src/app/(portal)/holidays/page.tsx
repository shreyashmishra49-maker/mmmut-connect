import { Sun, Trash2 } from "lucide-react";
import { getCurrentSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/env";
import { listHolidays } from "@/features/holidays/queries";
import { deleteHolidayAction } from "@/features/holidays/actions";
import { HOLIDAY_CATEGORY_LABELS } from "@/features/holidays/schemas";
import { HolidayForm } from "@/features/holidays/components/holiday-form";
import { SupabaseSetupBanner } from "@/components/ui/supabase-setup-banner";

export const metadata = {
  title: "Holidays",
};

export const dynamic = "force-dynamic";

export default async function HolidaysPage() {
  const supabaseReady = isSupabaseConfigured();
  const session = await getCurrentSession();
  const isAdmin = session?.role === "admin";

  const { items, error } = session
    ? await listHolidays()
    : { items: [], error: undefined };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef4ff] text-[#2563eb]">
          <Sun className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Holidays</h1>
          <p className="text-xs text-slate-500">
            Official academic holiday schedule managed by administrators.
          </p>
        </div>
      </header>

      {!supabaseReady ? (
        <SupabaseSetupBanner moduleName="Holidays" />
      ) : !session ? (
        <SupabaseSetupBanner moduleName="Holidays" requiresAuth />
      ) : null}

      {isAdmin ? <HolidayForm /> : null}

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load holidays: {error}
        </p>
      ) : null}

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No official holidays added yet.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <ul className="divide-y divide-slate-200">
            {items.map((holiday) => (
              <li
                key={holiday.id}
                className="flex items-start justify-between gap-4 p-4"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-800">
                      {holiday.holiday_date}
                      {holiday.end_date ? ` → ${holiday.end_date}` : ""}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {HOLIDAY_CATEGORY_LABELS[holiday.category]}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-900">
                    {holiday.title}
                  </p>
                  {holiday.description ? (
                    <p className="mt-0.5 text-xs text-slate-600">
                      {holiday.description}
                    </p>
                  ) : null}
                </div>

                {isAdmin ? (
                  <form action={deleteHolidayAction}>
                    <input type="hidden" name="id" value={holiday.id} />
                    <button
                      type="submit"
                      aria-label={`Delete ${holiday.title}`}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
