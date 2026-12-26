import { HelpCircle, Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata = {
  title: "Helpdesk & Support",
};

export const dynamic = "force-dynamic";

const FAQS = [
  {
    q: "How do I access the Digital Library?",
    a: "Students can access the Digital Library through the navigation menu using their institutional credentials for protected e-resource downloads.",
  },
  {
    q: "Where is the Notice Board updated?",
    a: "University announcements and notices are published in the Notices section of the portal for academic, examination, and campus updates.",
  },
  {
    q: "How can I view my class timetable?",
    a: "Personalized schedules are available under the Timetable tab for enrolled sections and assigned courses.",
  },
  {
    q: "How do I join student clubs?",
    a: "Explore the Clubs and Events page to see active organizations, upcoming activities, and RSVP options for campus life.",
  },
  {
    q: "Who do I contact for portal help?",
    a: "Use this Helpdesk & Support page once your university support email and ticketing backend are configured.",
  },
] as const;

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f3f4f6] text-[#102a43]">
      <SiteHeader />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-[#001848] via-[#102a43] to-[#1a3a5c] py-16 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-xs font-bold tracking-widest text-[#93c5fd] uppercase">
              Support
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Helpdesk &amp; Support
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#dbeafe]/90">
              Have questions about your portal, academic records, or campus
              life? Reach out through official MMMUT support channels.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl space-y-12 px-6 py-14">
          {/* 3-Column Contact Cards */}
          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-[#c3cad0]/80 bg-white p-6 shadow-sm">
              <Mail className="h-6 w-6 text-[#2563eb]" aria-hidden="true" />
              <h2 className="mt-4 text-sm font-bold text-[#102a43]">
                Technical Assistance
              </h2>
              <p className="mt-1 text-xs text-[#647585]">
                Configure official IT helpdesk email in deployment settings.
              </p>
            </article>
            <article className="rounded-2xl border border-[#c3cad0]/80 bg-white p-6 shadow-sm">
              <Phone className="h-6 w-6 text-[#2563eb]" aria-hidden="true" />
              <h2 className="mt-4 text-sm font-bold text-[#102a43]">
                General Inquiries
              </h2>
              <p className="mt-1 text-xs text-[#647585]">
                Configure official campus inquiry phone number before launch.
              </p>
            </article>
            <article className="rounded-2xl border border-[#c3cad0]/80 bg-white p-6 shadow-sm">
              <MapPin className="h-6 w-6 text-[#2563eb]" aria-hidden="true" />
              <h2 className="mt-4 text-sm font-bold text-[#102a43]">
                Campus Location
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#647585]">
                IT Resource Centre, MMMUT Gorakhpur, Uttar Pradesh, 273010
              </p>
            </article>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Support Ticket Form */}
            <section className="rounded-2xl border border-[#c3cad0]/80 bg-white p-7 shadow-sm">
              <h2 className="text-lg font-bold text-[#102a43]">
                Submit a Support Request
              </h2>
              <p className="mt-1 text-xs text-[#647585]">
                Connect a Supabase helpdesk table or mail provider to activate
                live submissions.
              </p>

              <form className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="c-first"
                      className="block text-xs font-semibold text-[#102a43]"
                    >
                      First Name *
                    </label>
                    <input
                      id="c-first"
                      disabled
                      className="mt-1 block w-full rounded-lg border border-[#c3cad0] bg-[#f3f4f6] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-last"
                      className="block text-xs font-semibold text-[#102a43]"
                    >
                      Last Name *
                    </label>
                    <input
                      id="c-last"
                      disabled
                      className="mt-1 block w-full rounded-lg border border-[#c3cad0] bg-[#f3f4f6] px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="c-id"
                      className="block text-xs font-semibold text-[#102a43]"
                    >
                      Student / Faculty ID *
                    </label>
                    <input
                      id="c-id"
                      disabled
                      className="mt-1 block w-full rounded-lg border border-[#c3cad0] bg-[#f3f4f6] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-cat"
                      className="block text-xs font-semibold text-[#102a43]"
                    >
                      Category *
                    </label>
                    <select
                      id="c-cat"
                      disabled
                      className="mt-1 block w-full rounded-lg border border-[#c3cad0] bg-[#f3f4f6] px-3 py-2 text-sm"
                    >
                      <option>Technical</option>
                      <option>Academic</option>
                      <option>General</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-email"
                    className="block text-xs font-semibold text-[#102a43]"
                  >
                    University Email Address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    disabled
                    className="mt-1 block w-full rounded-lg border border-[#c3cad0] bg-[#f3f4f6] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="c-subject"
                    className="block text-xs font-semibold text-[#102a43]"
                  >
                    Subject *
                  </label>
                  <input
                    id="c-subject"
                    disabled
                    className="mt-1 block w-full rounded-lg border border-[#c3cad0] bg-[#f3f4f6] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="c-msg"
                    className="block text-xs font-semibold text-[#102a43]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    disabled
                    className="mt-1 block w-full rounded-lg border border-[#c3cad0] bg-[#f3f4f6] px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-lg bg-[#c3cad0] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Submit (Enable in Backend)
                </button>
              </form>
            </section>

            {/* FAQs */}
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle
                  className="h-5 w-5 text-[#2563eb]"
                  aria-hidden="true"
                />
                <h2 className="text-lg font-bold text-[#102a43]">
                  Portal Support &amp; FAQs
                </h2>
              </div>

              <div className="space-y-3">
                {FAQS.map((faq) => (
                  <article
                    key={faq.q}
                    className="rounded-2xl border border-[#c3cad0]/80 bg-white p-5 shadow-sm"
                  >
                    <h3 className="text-sm font-bold text-[#102a43]">{faq.q}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#647585]">
                      {faq.a}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
