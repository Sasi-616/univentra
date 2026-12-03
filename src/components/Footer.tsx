import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenDemo: (plan?: string) => void;
}

export function Footer({ onOpenDemo }: FooterProps) {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="mx-auto max-w-(--container-page) px-5 pt-16 pb-8 md:px-10 lg:pt-[5.3125rem] xl:px-20">
      <div className="grid gap-14 border-b border-slate-200 pb-12 xl:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)] xl:gap-16">
        <div>
          <Link to="/" className="inline-flex items-center" aria-label="UNIVENTRA Home">
            <img
              src="/assets/logos/Logo.svg"
              alt="UNIVENTRA — Education. Administration. Connected."
              className="h-12 w-auto object-contain sm:h-14"
            />
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-[#475569]">
            Education. Administration. Connected. A multi-tenant cloud ERP by{' '}
            <a
              href="https://shanixdigitaltechnologies.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0F172A] underline-offset-2 hover:text-[#2563EB] hover:underline"
            >
              Shanix Digital Technologies
            </a>
            .
          </p>

          {/* MAC Footer Newsletter Input with Dark Circle Submit Button */}
          <form onSubmit={handleSubscribe} className="mt-6">
            <label htmlFor="footer-email" className="mb-2 block text-xs font-semibold text-[#0F172A]">
              Get campus ERP updates in your inbox
            </label>
            <div className="flex items-center rounded-full border border-slate-300 bg-white p-1">
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="principal@institution.edu.in"
                className="w-full bg-transparent px-3.5 py-2 text-xs text-[#0F172A] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[#0F172A] text-white transition-colors hover:bg-[#2563EB]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {subscribed && (
              <p className="mt-2 text-xs font-semibold text-[#059669]">
                Subscribed! We&apos;ll share UNIVENTRA release notes.
              </p>
            )}
          </form>

          {/* 4 Circular White Social Icon Buttons (Exact MAC Footer Row) */}
          <div className="mt-6 flex items-center gap-2.5">
            {[
              { label: 'Facebook', text: 'f', href: 'https://shanixdigitaltechnologies.in' },
              { label: 'X / Twitter', text: '𝕏', href: 'https://shanixdigitaltechnologies.in' },
              { label: 'LinkedIn', text: 'in', href: 'https://shanixdigitaltechnologies.in' },
              { label: 'Instagram', text: 'ig', href: 'https://shanixdigitaltechnologies.in' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full bg-white text-xs font-bold text-[#0F172A] shadow-xs transition-colors hover:bg-[#0F172A] hover:text-white"
              >
                {s.text}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <h4 className="mb-4 text-sm font-bold text-[#0F172A]">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link to="/" className="hover:text-[#2563EB]">Home</Link></li>
              <li><Link to="/features" className="hover:text-[#2563EB]">Modules</Link></li>
              <li><Link to="/portals" className="hover:text-[#2563EB]">Portals</Link></li>
              <li><Link to="/pricing" className="hover:text-[#2563EB]">Pricing</Link></li>
              <li><Link to="/about" className="hover:text-[#2563EB]">About</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-[#0F172A]">Modules</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link to="/features" className="hover:text-[#2563EB]">Admissions &amp; SIS</Link></li>
              <li><Link to="/features" className="hover:text-[#2563EB]">Biometric Attendance</Link></li>
              <li><Link to="/features" className="hover:text-[#2563EB]">CBSE &amp; CBCS Exams</Link></li>
              <li><Link to="/features" className="hover:text-[#2563EB]">UPI Fee &amp; HR Payroll</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-[#0F172A]">Legal</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link to="/privacy-policy" className="hover:text-[#2563EB]">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#2563EB]">Terms of Service</Link></li>
              <li><Link to="/login" className="hover:text-[#2563EB]">Institution Login</Link></li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemo()}
                  className="cursor-pointer hover:text-[#2563EB]"
                >
                  Book Live Demo
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-[#0F172A]">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
                <span className="tabular-nums">+91 93468 17013</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
                <span className="break-all">office@shanixdigitaltechnologies.in</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F172A]" aria-hidden="true" />
                <span>Andhra Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-xs text-slate-500">
        <p>&copy; {year} UNIVENTRA &bull; Shanix Digital Technologies. All rights reserved.</p>
        <p>Engineered in India for Schools, Colleges, Universities &amp; Multi-Campus Trusts</p>
      </div>
    </footer>
  );
}
