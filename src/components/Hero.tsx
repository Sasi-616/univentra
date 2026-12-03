import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp } from 'lucide-react';

interface HeroProps {
  onOpenDemo: (plan?: string) => void;
}

type RoleKey = 'admin' | 'faculty' | 'student' | 'parent';

export function Hero({ onOpenDemo }: HeroProps) {
  const [role, setRole] = useState<RoleKey>('admin');

  const roleMetrics: Record<RoleKey, { stat: string; label: string; pct: string; tag: string }> = {
    admin: { stat: '2,840+', label: 'Active students synced across multi-campus portals', pct: '84%', tag: '94.6% Attendance' },
    faculty: { stat: '10 sec', label: 'Mobile roll call & internal marks moderation', pct: '86%', tag: '86% Marks Locked' },
    student: { stat: '8.92', label: 'Live semester CGPA & QR-verified hall ticket', pct: '91%', tag: 'CBCS Ready' },
    parent: { stat: '₹18.4L', label: 'Fee collected via Razorpay UPI & WhatsApp alerts', pct: '92%', tag: 'UPI Auto-Sync' },
  };

  const current = roleMetrics[role];

  return (
    <section
      id="top"
      className="mx-auto grid max-w-(--container-page) gap-12 px-5 pt-8 pb-16 md:px-10 lg:pt-[3.125rem] xl:grid-cols-[minmax(0,1fr)_35.6875rem] xl:grid-rows-[auto_1fr] xl:gap-8 xl:px-20 xl:pb-16"
    >
      {/* Left Column — MAC Exact Typography & Actions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col justify-center"
      >
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0F172A] leading-[1.08] sm:text-5xl lg:text-[4.25rem]">
          Run every campus operation with connected precision
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
          An enterprise Education ERP by Shanix Digital Technologies—unifying admissions, attendance, CBSE/CBCS exams, UPI fees, HR, and parent portals.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => onOpenDemo()}
            className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-[#0F172A] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A8A] sm:text-base"
          >
            Schedule Call
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link
            to="/features"
            className="inline-flex items-center justify-center py-4 text-sm font-semibold text-[#0F172A] underline underline-offset-4 transition-colors hover:text-[#2563EB] sm:text-base"
          >
            Explore Modules
          </Link>
        </div>

        {/* Bottom-Left Trusted Strip */}
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 pt-4">
          <span className="max-w-[10rem] text-xs font-medium leading-snug text-slate-500">
            Trusted by Indian Educational Institutions
          </span>
          <div className="flex flex-wrap items-center gap-6 text-sm font-bold tracking-tight text-slate-500">
            <span>CBSE &amp; ICSE</span>
            <span>State Board</span>
            <span>Universities</span>
          </div>
        </div>
      </motion.div>

      {/* Right Column — MAC Exact 2-Row Bento (Quarter-Circle Card + 230+ Gray Card + Wide Dark Bottom Card) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08 }}
        className="grid gap-4"
        aria-label="UNIVENTRA Interactive Hero Bento"
      >
        {/* Top Row: 2 Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Top-Left: MAC Quarter-Circle Arch Photo Card + Overlapping Circular Trend Badge */}
          <div className="relative pt-3 pr-3">
            {/* Overlapping Circular Badge */}
            <div
              className="absolute top-0 right-0 z-10 grid h-14 w-14 place-items-center rounded-full bg-[#0F172A] text-[#60A5FA] shadow-lg ring-4 ring-[#F4F4F4]"
              aria-hidden="true"
            >
              <TrendingUp className="h-6 w-6" />
            </div>

            <div className="relative h-full min-h-[220px] overflow-hidden rounded-tl-[8.5rem] rounded-tr-[1.5rem] rounded-b-[1.5rem] bg-[#1E3A8A] shadow-md">
              <img
                src="/assets/multitenenterp.jpg"
                alt="UNIVENTRA Multi-Tenant Cloud ERP"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/35 to-transparent p-5">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-blue-100 backdrop-blur-xs">
                  {current.tag}
                </span>
              </div>
            </div>
          </div>

          {/* Top-Right: MAC Light-Gray (#EAEAEA) Stat Card with Progress Bar & Role Switcher */}
          <div className="flex flex-col justify-between rounded-[1.5rem] bg-[#EAEAEA] p-6">
            <div className="flex flex-wrap gap-1">
              {(['admin', 'faculty', 'student', 'parent'] as RoleKey[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize transition-colors ${
                    role === r
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white/75 text-slate-600 hover:bg-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="my-4">
              <div className="tabular-nums text-5xl font-bold tracking-tight text-[#0F172A]">
                {current.stat}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {current.label}
              </p>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
                style={{ width: current.pct }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Row: MAC Wide Dark Card with 3 Rising Vertical Bars Flush to Bottom */}
        <div className="panel-dark flex flex-col justify-between gap-6 overflow-hidden rounded-[1.5rem] px-7 pt-7 pb-0 sm:flex-row sm:items-end">
          <div className="max-w-xs pb-7">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-0.5 w-8 bg-white/70" aria-hidden="true" />
              <span className="text-xs font-medium text-blue-200">
                Education. Administration. Connected.
              </span>
            </div>
            <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">
              Drive Higher Attendance and Zero-Leakage Fee Collection
            </h2>
          </div>

          {/* 3 Rising Bars Flush to Bottom Edge (Exact MAC Hero Bottom Graphic) */}
          <div className="flex items-end gap-3 self-end pt-4" aria-hidden="true">
            <span className="h-14 w-7 rounded-t-md bg-[#1E40AF]" />
            <span className="h-22 w-7 rounded-t-md bg-[#3B82F6]" />
            <span className="h-32 w-7 rounded-t-md bg-[#60A5FA]" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
