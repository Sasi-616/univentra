export function TermsPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6">
        <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
          Legal Terms
        </span>
        <h1 className="mb-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mb-8 text-sm text-slate-500">
          Effective Date: January 1, 2026 &bull; Shanix Digital Technologies
        </p>

        <div className="space-y-6 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
          <div>
            <h2 className="mb-2 text-lg font-bold text-slate-900">1. SaaS Subscription &amp; Authorized Use</h2>
            <p>
              UNIVENTRA is licensed on a per-active-student subscription basis to authorized educational institutions. Institutions are responsible for managing role assignments across their Admin, Faculty, Accountant, Student, and Parent accounts.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-slate-900">2. Service Availability &amp; Support</h2>
            <p>
              Shanix Digital Technologies targets 99.9% cloud platform uptime with automated daily backups and zero-downtime academic-year rollovers. Dedicated implementation and support SLAs are governed by the selected plan tier.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-slate-900">3. Data Portability</h2>
            <p>
              Institutions retain full ownership of their academic, attendance, and financial records and may export their data in standard CSV/Excel formats at any time during an active subscription.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
