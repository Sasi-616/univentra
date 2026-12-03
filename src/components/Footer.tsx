import { Link } from 'react-router-dom';

interface FooterProps {
  onOpenDemo: (plan?: string) => void;
}

export function Footer({ onOpenDemo }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-200 pb-12 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center" aria-label="UNIVENTRA Home">
              <img
                src="/assets/logos/Logo.svg"
                alt="UNIVENTRA — Education. Administration. Connected."
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm font-semibold text-[#0F172A]">
              Education. Administration. Connected.
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              A Product by{' '}
              <a
                href="https://shanixdigitaltechnologies.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-700 underline-offset-2 hover:text-[#1E3A8A] hover:underline"
              >
                Shanix Digital Technologies
              </a>
            </p>
          </div>

          <div>
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Product Modules
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link to="/features" className="transition-colors hover:text-[#2563EB]">Online Admissions &amp; SIS</Link></li>
              <li><Link to="/features" className="transition-colors hover:text-[#2563EB]">Biometric Attendance</Link></li>
              <li><Link to="/features" className="transition-colors hover:text-[#2563EB]">CBSE &amp; CBCS Exams</Link></li>
              <li><Link to="/features" className="transition-colors hover:text-[#2563EB]">UPI Fee &amp; HR Payroll</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Portals
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link to="/portals" className="transition-colors hover:text-[#2563EB]">Principal &amp; Admin</Link></li>
              <li><Link to="/portals" className="transition-colors hover:text-[#2563EB]">Faculty &amp; HODs</Link></li>
              <li><Link to="/portals" className="transition-colors hover:text-[#2563EB]">Parent &amp; Student App</Link></li>
              <li><Link to="/login" className="transition-colors hover:text-[#2563EB]">Institution Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link to="/about" className="transition-colors hover:text-[#2563EB]">About UNIVENTRA</Link></li>
              <li><Link to="/pricing" className="transition-colors hover:text-[#2563EB]">SaaS Pricing</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-[#2563EB]">Contact &amp; Sales</Link></li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemo()}
                  className="cursor-pointer transition-colors hover:text-[#2563EB]"
                >
                  Book Live Demo
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Legal &amp; Security
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link to="/privacy-policy" className="transition-colors hover:text-[#2563EB]">Privacy Policy</Link></li>
              <li><Link to="/terms" className="transition-colors hover:text-[#2563EB]">Terms of Service</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-[#2563EB]">Multi-Tenant Isolation</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-[#2563EB]">DPDP Act Readiness</Link></li>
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
