interface FooterProps {
  onOpenDemo: (plan?: string) => void;
}

export function Footer({ onOpenDemo }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 pt-14 pb-8">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-200 pb-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <a href="#top" className="inline-flex items-center" aria-label="UNIVENTRA Home">
              <img
                src="/assets/logos/Logo.svg"
                alt="UNIVENTRA — Education. Administration. Connected."
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="mt-3 text-sm font-semibold text-slate-900">
              Education. Administration. Connected.
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              A Product by{' '}
              <a
                href="https://shanixdigitaltechnologies.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-700 underline-offset-2 hover:text-brand-900 hover:underline"
              >
                Shanix Digital Technologies
              </a>
            </p>
          </div>

          <div>
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-slate-900">
              Product Modules
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><a href="#modules" className="transition-colors hover:text-brand-900">Online Admissions &amp; SIS</a></li>
              <li><a href="#modules" className="transition-colors hover:text-brand-900">Biometric Attendance</a></li>
              <li><a href="#modules" className="transition-colors hover:text-brand-900">CBSE &amp; CBCS Exams</a></li>
              <li><a href="#modules" className="transition-colors hover:text-brand-900">UPI Fee &amp; HR Payroll</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-slate-900">
              Portals
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><a href="#portals" className="transition-colors hover:text-brand-900">Principal &amp; Admin</a></li>
              <li><a href="#portals" className="transition-colors hover:text-brand-900">Faculty &amp; HODs</a></li>
              <li><a href="#portals" className="transition-colors hover:text-brand-900">Parent &amp; Student App</a></li>
              <li><a href="#portals" className="transition-colors hover:text-brand-900">Multi-Campus Super Admin</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-slate-900">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><a href="#onboarding" className="transition-colors hover:text-brand-900">Onboarding Process</a></li>
              <li><a href="#pricing" className="transition-colors hover:text-brand-900">SaaS Pricing</a></li>
              <li><a href="#integrations" className="transition-colors hover:text-brand-900">Integrations</a></li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemo()}
                  className="cursor-pointer transition-colors hover:text-brand-900"
                >
                  Book Live Demo
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-slate-900">
              Legal &amp; Security
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><a href="#faq" className="transition-colors hover:text-brand-900">Multi-Tenant Isolation</a></li>
              <li><a href="#faq" className="transition-colors hover:text-brand-900">DPDP Act Readiness</a></li>
              <li><a href="#faq" className="transition-colors hover:text-brand-900">Role &amp; Audit Controls</a></li>
              <li><a href="#faq" className="transition-colors hover:text-brand-900">99.9% Uptime SLA</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-xs text-slate-500">
          <p>&copy; {year} UNIVENTRA &bull; Shanix Digital Technologies. All rights reserved.</p>
          <p>Engineered in India for Schools, Colleges, Universities &amp; Multi-Campus Trusts</p>
        </div>
      </div>
    </footer>
  );
}
