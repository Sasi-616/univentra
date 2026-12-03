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

  const roleMetrics: Record<RoleKey, { stat: string; label: string; badge: string }> = {
    admin: { stat: '2,840+', label: 'Active Students & Multi-Campus Sync', badge: '94.6% Attendance' },
    faculty: { stat: '10 sec', label: 'Mobile Roll Call & Marks Moderation', badge: '86% Locked' },
    student: { stat: '8.92', label: 'Live Semester CGPA & QR Hall Ticket', badge: 'CBCS Ready' },
    parent: { stat: '₹14,500', label: '2-Tap UPI Fee Pay & WhatsApp Alerts', badge: 'Bus Live' },
  };

  const current = roleMetrics[role];

  return (
    <section
      id="top"
      className="mx-auto grid max-w-(--container-page) gap-12 px-5 pt-8 pb-16 md:px-10 lg:pt-[3.125rem] xl:grid-cols-[minmax(0,1fr)_35.6875rem] xl:grid-rows-[auto_1fr] xl:gap-8 xl:px-20 xl:pb-16"
    >
      {/* Top-Left Hero Copy (Exact MAC Hero Rhythm) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col justify-center"
      >
        <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0F172A] leading-[1.1] sm:text-5xl lg:text-[4.25rem]">
          Run every campus operation with connected precision
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
          An enterprise Education ERP by Shanix Digital Technologies—unifying admissions, attendance, CBSE/CBCS exams, UPI fees, HR, and parent portals.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenDemo()}
            className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-[#2563EB] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:text-base"
          >
            Schedule Call
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link
            to="/features"
            className="inline-flex items-center justify-center rounded-full px-5 py-4 text-sm font-semibold text-[#0F172A] underline underline-offset-4 transition-colors hover:text-[#2563EB] sm:text-base"
          >
            Explore Modules
          </Link>
        </div>

        {/* Bottom-Left Trusted Strip (Exact MAC Hero Footer Strip) */}
        <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-slate-200/90 pt-7">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Built for Indian Institutions
          </span>
          <div className="flex flex-wrap items-center gap-5 text-sm font-bold text-slate-600">
            <span>CBSE &amp; ICSE</span>
            <span>State Board</span>
            <span>Engineering</span>
            <span>Universities</span>
          </div>
        </div>
      </motion.div>

      {/* Right Column — MAC Exact 3-Card Bento Composition (35.6875rem) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08 }}
        className="grid gap-4"
        aria-label="UNIVENTRA Interactive Hero Bento"
      >
        {/* Top Row: 2 Side-by-Side Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Card 1: MAC Light-Gray/White Stat Card with Role Switcher */}
          <div className="flex flex-col justify-between rounded-[1.5rem] bg-[#EAEAEA] p-6">
            <div className="flex flex-wrap gap-1">
              {(['admin', 'faculty', 'student', 'parent'] as RoleKey[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${
                    role === r
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-white/70 text-slate-600 hover:bg-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="my-6">
              <div className="tabular-nums text-5xl font-bold tracking-tight text-[#0F172A]">
                {current.stat}
              </div>
              <p className="mt-2 text-sm leading-snug text-slate-600">{current.label}</p>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-white/80">
              <div className="h-full w-4/5 rounded-full bg-[#2563EB]" />
            </div>
          </div>

          {/* Card 2: Rounded Visual Status Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-bold text-[#1E3A8A]">
                {current.badge}
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#2563EB] text-white">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs">
                <span className="font-semibold text-slate-800">Razorpay UPI</span>
                <span className="tabular-nums font-bold text-[#059669]">+₹18.4L</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs">
                <span className="font-semibold text-slate-800">WhatsApp API</span>
                <span className="font-bold text-[#059669]">Synced</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs">
                <span className="font-semibold text-slate-800">Pending TCs</span>
                <span className="tabular-nums font-bold text-[#D97706]">12</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Wide Dark/Indigo Feature Card (Exact MAC Hero Bottom Card) */}
        <div className="panel-dark flex flex-col justify-between gap-6 rounded-[1.5rem] p-7 sm:flex-row sm:items-end">
          <div className="max-w-xs">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-0.5 w-8 bg-blue-400" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Education. Administration. Connected.
              </span>
            </div>
            <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">
              Drive Higher Attendance &amp; Zero-Leakage Fee Collection
            </h2>
          </div>

          {/* Mini Bar Chart (MAC Hero Graphic Accent) */}
          <div className="flex items-end gap-2 self-start sm:self-end" aria-hidden="true">
            <span className="h-8 w-5 rounded-t-md bg-white/20" />
            <span className="h-12 w-5 rounded-t-md bg-white/35" />
            <span className="h-16 w-5 rounded-t-md bg-blue-400/70" />
            <span className="h-22 w-5 rounded-t-md bg-[#2563EB]" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
