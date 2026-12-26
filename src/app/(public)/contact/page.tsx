import { HelpCircle } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FeatureBanner } from "@/components/layout/feature-banner";

export const metadata = {
  title: "Helpdesk & Support",
};

export const dynamic = "force-dynamic";

const FAQS = [
  {
    q: "How do I access the Digital Library?",
    a: "Students can access the Digital Library through the navigation menu using their institutional credentials for e-resource access.",
  },
  {
    q: "Where is the Notice Board updated?",
    a: 'University announcements and notices are published daily in the "Notices" section of the portal for all academic updates.',
  },
  {
    q: "How can I view my class timetable?",
    a: 'Personalized schedules are available under the "Timetable" tab for all registered courses, updated for each new semester.',
  },
  {
    q: "How do I join student clubs?",
    a: 'Explore the "Clubs and Events" page to see active organizations, upcoming activities, and registration links for campus life.',
  },
  {
    q: "Who do I contact for portal help?",
    a: 'For technical issues, visit the "Contact / Helpdesk" page to submit a ticket or reach out to the university IT support team.',
  },
] as const;

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[#102a43]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1360px] flex-1 space-y-12 px-6 py-10 sm:px-10">
        <FeatureBanner
          imageSrc="/wix/about-3.jpg"
          imageAlt="Campus Helpdesk and Support"
          eyebrow="Support"
          icon={<HelpCircle className="h-5 w-5" aria-hidden="true" />}
          title="Helpdesk & Support"
          description="Have questions about your portal, academic records, or campus life? Our dedicated support team is here to assist you."
        />

        {/* 2-Column Split inside frosted panel */}
        <section className="grid gap-12 rounded-[24px] border border-white/80 bg-white/88 p-8 shadow-md backdrop-blur-md sm:p-10 lg:grid-cols-2">
          <div className="pt-2">
            <h2 className="text-2xl font-bold tracking-tight text-[#102a43] sm:text-3xl">
              Reach Our Team
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4b5563]">
              Reach out for technical assistance, account verification, or
              general campus portal inquiries.
            </p>

            <div className="mt-10 space-y-6 text-sm">
              <div>
                <h2 className="font-bold text-[#102a43]">
                  Technical Assistance
                </h2>
                <p className="mt-1 text-[#4b5563]">
                  Configure official support email before launch
                </p>
              </div>
              <div>
                <h2 className="font-bold text-[#102a43]">General Inquiries</h2>
                <p className="mt-1 text-[#4b5563]">
                  Configure official campus inquiry phone before launch
                </p>
              </div>
              <div>
                <h2 className="font-bold text-[#102a43]">Campus Location</h2>
                <p className="mt-1 text-[#4b5563]">
                  IT Resource Centre, MMMUT Gorakhpur, Uttar Pradesh, 273010
                </p>
              </div>
            </div>
          </div>

          {/* Exact soft gray card with underline inputs matching Wix contact.png */}
          <form className="space-y-6 rounded-2xl bg-[#f3f4f6] p-8 sm:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#102a43]">
                  First Name *
                </label>
                <input
                  disabled
                  className="mt-1.5 w-full border-b border-[#c3cad0] bg-transparent py-2 text-sm focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#102a43]">
                  Last Name *
                </label>
                <input
                  disabled
                  className="mt-1.5 w-full border-b border-[#c3cad0] bg-transparent py-2 text-sm focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#102a43]">
                Student/Faculty ID *
              </label>
              <input
                disabled
                placeholder="Enter your university ID number"
                className="mt-1.5 w-full border-b border-[#c3cad0] bg-transparent py-2 text-sm placeholder:text-[#9ca3af] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#102a43]">
                University Email Address *
              </label>
              <input
                disabled
                type="email"
                placeholder="Enter your university email"
                className="mt-1.5 w-full border-b border-[#c3cad0] bg-transparent py-2 text-sm placeholder:text-[#9ca3af] focus:outline-none"
              />
            </div>

            <div>
              <p className="text-xs font-medium text-[#102a43]">Category *</p>
              <div className="mt-2.5 flex flex-wrap gap-6 text-xs text-[#4b5563]">
                <label className="inline-flex items-center gap-2">
                  <input type="radio" name="cat" disabled />
                  Technical
                </label>
                <label className="inline-flex items-center gap-2">
                  <input type="radio" name="cat" disabled />
                  Academic
                </label>
                <label className="inline-flex items-center gap-2">
                  <input type="radio" name="cat" disabled />
                  General
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#102a43]">
                Subject *
              </label>
              <input
                disabled
                placeholder="Brief summary of your request"
                className="mt-1.5 w-full border-b border-[#c3cad0] bg-transparent py-2 text-sm placeholder:text-[#9ca3af] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#102a43]">
                Message *
              </label>
              <textarea
                disabled
                rows={3}
                placeholder="Please provide detailed information about your request"
                className="mt-1.5 w-full border-b border-[#c3cad0] bg-transparent py-2 text-sm placeholder:text-[#9ca3af] focus:outline-none"
              />
            </div>

            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-[4px] bg-[#2563eb] py-3 text-sm font-semibold text-white opacity-90"
            >
              Submit
            </button>
          </form>
        </section>

        {/* Hairline-Divided FAQs inside frosted panel */}
        <section className="mx-auto max-w-4xl rounded-[24px] border border-white/80 bg-white/88 p-8 shadow-md backdrop-blur-md sm:p-10">
          <h2 className="text-3xl font-bold tracking-tight text-[#102a43] sm:text-4xl">
            Portal Support &amp; FAQs
          </h2>

          <div className="mt-10 divide-y divide-[#4b5563]/60 border-b border-[#4b5563]/60">
            {FAQS.map((faq) => (
              <div key={faq.q} className="py-6">
                <h3 className="text-base font-bold text-[#102a43]">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
