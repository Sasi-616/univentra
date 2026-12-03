import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

interface FaqAccordionProps {
  onOpenDemo?: (plan?: string) => void;
}

const faqs = [
  {
    q: "How does UNIVENTRA ensure our institution's data is isolated and secure?",
    a: 'UNIVENTRA uses strict multi-tenant data isolation so each school, college, or trust operates inside an encrypted, logically separated tenant boundary. All traffic is secured with TLS 1.3, role-based access control spans 22+ granular permissions, and every fee edit, grade change, or TC issuance is recorded in an immutable audit trail.',
    open: true,
  },
  {
    q: 'Does it support both CBSE/ICSE school grading and University CBCS / CGPA systems?',
    a: 'Yes. You can configure term-based scholastic and co-scholastic report cards for CBSE, ICSE, or State Boards, as well as credit-based Choice Based Credit System (CBCS) grading, SGPA/CGPA computation, internal/external split rules, and revaluation workflows for degree and engineering colleges.',
    open: false,
  },
  {
    q: 'We currently manage everything in Excel and Tally. How hard is data migration?',
    a: 'Our onboarding team provides validated Excel/CSV migration templates and runs automated pre-checks for duplicate admission numbers, missing guardian phone numbers, and opening fee balances. Most institutions migrate their full student and staff directory in under 48 hours.',
    open: false,
  },
  {
    q: 'Can UNIVENTRA connect with our existing biometric attendance machines?',
    a: 'Yes. UNIVENTRA supports push-API and cloud-sync bridges for popular biometric, face-recognition, and RFID gate devices (including eSSL and Hikvision). Student punch-ins automatically mark daily attendance and trigger instant WhatsApp/SMS arrival or absence alerts to parents.',
    open: false,
  },
  {
    q: "Can we use our own institution's domain name and branding on the portals?",
    a: 'On our Enterprise plan, institutions and multi-campus trusts get full white-label support—including custom subdomains (such as erp.yourinstitution.edu.in), your institution logo across login screens, hall tickets, fee receipts, and Transfer Certificates.',
    open: false,
  },
];

export function FaqAccordion({ onOpenDemo }: FaqAccordionProps) {
  return (
    <section id="faq" className="px-2 py-2 sm:px-4 sm:py-4" aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-(--container-panel) gap-12 rounded-[2rem] bg-white px-5 py-14 md:px-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 xl:px-16 xl:py-20">
        {/* Left Column (MAC 2fr Split) */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 id="faq-heading" className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
              Institutional ERP FAQs
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              As an enterprise Education ERP provider, we are dedicated to transparent security, data migration, and compliance answers for campus leaders.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenDemo?.()}
                className="cursor-pointer rounded-full border border-[#0F172A] px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white"
              >
                More Questions
              </button>
              <Link
                to="/contact"
                className="px-4 py-3 text-sm font-semibold text-[#0F172A] underline underline-offset-4 hover:text-[#2563EB]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column (MAC 3fr Accordion) */}
        <div className="faq-accordion divide-y divide-slate-200 border-t border-b border-slate-200">
          {faqs.map((item) => (
            <details key={item.q} open={item.open} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A] sm:text-lg [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#EEF2FF] text-[#1E3A8A] transition-transform duration-200 group-open:rotate-45 group-open:bg-[#2563EB] group-open:text-white"
                  aria-hidden="true"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <div className="pt-3 pr-10 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
