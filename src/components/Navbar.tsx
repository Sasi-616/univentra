import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  GraduationCap,
  Fingerprint,
  IndianRupee,
  Bus,
  Shield,
  Users,
  Building2,
  BookOpen,
  Bell,
} from 'lucide-react';

interface NavbarProps {
  onOpenDemo: (plan?: string) => void;
}

const modulesMenu = [
  { icon: GraduationCap, title: 'Admissions & SIS', sub: 'Paperless enrollment & 360° profiles', to: '/features' },
  { icon: Fingerprint, title: 'Attendance & Exams', sub: 'Biometric sync & CBCS / CBSE grades', to: '/features' },
  { icon: IndianRupee, title: 'Fees & Staff Payroll', sub: 'UPI auto-sync, GST receipts & HR', to: '/features' },
  { icon: Bus, title: 'Campus & Transport', sub: 'GPS bus tracking, hostel & library', to: '/features' },
];

const portalsMenu = [
  { icon: Shield, title: 'Principal & Admin', sub: 'Real-time campus KPIs & approvals', to: '/portals' },
  { icon: BookOpen, title: 'Faculty & HODs', sub: '10-second roll call & marks entry', to: '/portals' },
  { icon: Users, title: 'Parent & Student', sub: 'Multi-child UPI pay & hall tickets', to: '/portals' },
  { icon: Building2, title: 'Multi-Campus Trust', sub: 'Master switcher & consolidated finance', to: '/portals' },
];

export function Navbar({ onOpenDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'modules' | 'portals' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-[#F4F4F4]/90 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? 'border-b border-slate-200/80 shadow-xs' : ''
      }`}
    >
      <div className="mx-auto flex max-w-(--container-page) items-center justify-between gap-6 px-5 py-4 md:px-10 xl:px-20 xl:py-5">
        <Link to="/" className="flex shrink-0 items-center" aria-label="UNIVENTRA Home">
          <img
            src="/assets/logos/Logo.svg"
            alt="UNIVENTRA — Education. Administration. Connected."
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-8 xl:flex" aria-label="Main">
            {/* Modules Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('modules')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'modules'}
                onClick={() => setOpenMenu(openMenu === 'modules' ? null : 'modules')}
                className="relative flex cursor-pointer items-center gap-2 py-2 text-base font-medium tracking-[-0.02em] whitespace-nowrap text-[#0F172A] transition-colors hover:text-[#2563EB]"
              >
                Modules
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    openMenu === 'modules' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
                {openMenu === 'modules' && (
                  <span
                    className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#2563EB]"
                    aria-hidden="true"
                  />
                )}
              </button>

              <AnimatePresence>
                {openMenu === 'modules' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.16 }}
                    className="absolute top-full left-0 z-50 mt-2 w-[620px] rounded-[1.75rem] border border-slate-200/80 bg-white p-4 shadow-2xl"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {modulesMenu.map(({ icon: Icon, title, sub, to }) => (
                        <Link
                          key={title}
                          to={to}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3.5 rounded-2xl p-3.5 transition-colors hover:bg-slate-50"
                        >
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#EEF2FF] text-[#1E3A8A]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 grow">
                            <span className="block text-[15px] font-bold tracking-[-0.02em] text-[#0F172A]">
                              {title}
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                              {sub}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>

                    <Link
                      to="/features"
                      onClick={() => setOpenMenu(null)}
                      className="mt-3 flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#0F172A] to-[#1E3A8A] px-5 py-4 text-white transition-opacity hover:opacity-95"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">Explore All 18+ Modules</div>
                        <div className="mt-0.5 text-xs text-blue-100/85">
                          One connected ERP. Zero spreadsheets. Built for Indian campuses.
                        </div>
                      </div>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2563EB] text-white">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Portals Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('portals')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'portals'}
                onClick={() => setOpenMenu(openMenu === 'portals' ? null : 'portals')}
                className="relative flex cursor-pointer items-center gap-2 py-2 text-base font-medium tracking-[-0.02em] whitespace-nowrap text-[#0F172A] transition-colors hover:text-[#2563EB]"
              >
                Portals
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    openMenu === 'portals' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
                {openMenu === 'portals' && (
                  <span
                    className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#2563EB]"
                    aria-hidden="true"
                  />
                )}
              </button>

              <AnimatePresence>
                {openMenu === 'portals' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.16 }}
                    className="absolute top-full left-0 z-50 mt-2 w-[620px] rounded-[1.75rem] border border-slate-200/80 bg-white p-4 shadow-2xl"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {portalsMenu.map(({ icon: Icon, title, sub, to }) => (
                        <Link
                          key={title}
                          to={to}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3.5 rounded-2xl p-3.5 transition-colors hover:bg-slate-50"
                        >
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#EEF2FF] text-[#1E3A8A]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 grow">
                            <span className="block text-[15px] font-bold tracking-[-0.02em] text-[#0F172A]">
                              {title}
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                              {sub}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>

                    <Link
                      to="/portals"
                      onClick={() => setOpenMenu(null)}
                      className="mt-3 flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#0F172A] to-[#1E3A8A] px-5 py-4 text-white transition-opacity hover:opacity-95"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">Explore All 6 Role Portals</div>
                        <div className="mt-0.5 text-xs text-blue-100/85">
                          Tailored workspaces for Admin, Faculty, Student, Parent &amp; Trust.
                        </div>
                      </div>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#2563EB] text-white">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                `py-2 text-base font-medium tracking-[-0.02em] whitespace-nowrap transition-colors ${
                  isActive ? 'text-[#2563EB]' : 'text-[#0F172A] hover:text-[#2563EB]'
                }`
              }
            >
              Pricing
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `py-2 text-base font-medium tracking-[-0.02em] whitespace-nowrap transition-colors ${
                  isActive ? 'text-[#2563EB]' : 'text-[#0F172A] hover:text-[#2563EB]'
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `py-2 text-base font-medium tracking-[-0.02em] whitespace-nowrap transition-colors ${
                  isActive ? 'text-[#2563EB]' : 'text-[#0F172A] hover:text-[#2563EB]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

        {/* Right Actions (Exact MAC Outlined Pill + Circular Dark Button) */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenDemo()}
            className="hidden cursor-pointer items-center justify-center rounded-full border border-[#0F172A] bg-transparent px-6 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white sm:inline-flex"
          >
            Get started
          </button>
          <Link
            to="/login"
            aria-label="Institution Login"
            title="Institution Login"
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#0F172A] text-white transition-colors hover:bg-[#2563EB] xl:inline-flex"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white text-[#0F172A] xl:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 xl:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              aria-label="Mobile Navigation"
              className="fixed inset-y-0 right-0 flex h-dvh w-[min(86dvw,340px)] flex-col gap-5 border-l border-slate-200 bg-white p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="font-[family-name:var(--font-display)] font-bold text-[#0F172A]">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Primary">
                <ul className="flex flex-col gap-1">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'Modules (18+)', to: '/features' },
                    { label: 'Role Portals', to: '/portals' },
                    { label: 'Pricing', to: '/pricing' },
                    { label: 'About Shanix', to: '/about' },
                    { label: 'Contact & Demo', to: '/contact' },
                  ].map((link) => (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        onClick={() => setDrawerOpen(false)}
                        className={({ isActive }) =>
                          `block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[#EEF2FF] font-semibold text-[#2563EB]'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-[#1E3A8A]'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto flex flex-col gap-2.5">
                <Link
                  to="/login"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-center text-sm font-semibold text-[#1E3A8A]"
                >
                  Institution Login
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenDemo();
                  }}
                  className="w-full cursor-pointer rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white"
                >
                  Book Free Demo
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
