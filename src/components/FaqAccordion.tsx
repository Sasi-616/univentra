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

export function FaqAccordion() {
  return (
    <section id="faq" className="py-16 sm:py-24" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-[840px] px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Frequently Asked Questions
          </span>
          <h2 id="faq-heading" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything Institutional Leaders Ask Before Switching
          </h2>
        </div>

        <div className="faq-accordion space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              open={item.open}
              className="group rounded-xl border border-slate-200 bg-white transition-colors open:border-brand-900/35 open:shadow-xs"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 font-[family-name:var(--font-display)] text-sm font-bold text-slate-900 hover:bg-slate-50 sm:text-base [&::-webkit-details-marker]:hidden">
                <span
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-brand-50 text-sm font-bold text-brand-900 transition-colors group-open:bg-brand-900 group-open:text-white"
                  aria-hidden="true"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">&minus;</span>
                </span>
                <span>{item.q}</span>
              </summary>
              <div className="px-5 pb-4 pl-14 text-sm leading-relaxed text-slate-600">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
