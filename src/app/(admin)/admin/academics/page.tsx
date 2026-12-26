import { getAcademicsOverview } from "@/features/admin/queries";
import {
  BranchForm,
  SectionForm,
  SubjectForm,
  TermForm,
} from "@/features/admin/components/academic-forms";

export const metadata = {
  title: "Academic Structure",
};

export const dynamic = "force-dynamic";

export default async function AdminAcademicsPage() {
  const { branches, terms, sections, subjects, error } =
    await getAcademicsOverview();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-slate-900">
          Academic Structure
        </h1>
        <p className="text-xs text-slate-500">
          Configure official branches, academic terms, sections, and subjects.
        </p>
      </header>

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load academics data: {error}
        </p>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        <BranchForm />
        <TermForm />
        <SectionForm branches={branches} terms={terms} />
        <SubjectForm branches={branches} />
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Branches</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">
            {branches.length}
          </p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Academic Terms</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">
            {terms.length}
          </p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Sections</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">
            {sections.length}
          </p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Subjects</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">
            {subjects.length}
          </p>
        </article>
      </section>
    </div>
  );
}
