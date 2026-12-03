import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Shield, GraduationCap, Users, Calculator, Building2, BookOpen, ArrowRight } from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';

interface PortalsPageProps {
  onOpenDemo: (plan?: string) => void;
}

const portalDetails = [
  {
    id: 'admin',
    icon: Shield,
    name: 'Institution Admin / Principal',
    headline: 'Total Campus Visibility & One-Click Approvals',
    summary:
      'Designed for Principals, Registrars, and Campus Directors to monitor daily attendance, fee inflow, staff leave requests, and pending Transfer Certificates without chasing department heads.',
    highlights: [
      'Real-time attendance & fee collection pulse across all classes/departments',
      'Digital approval queue for TCs, concessions, and staff leave substitutions',
      'Immutable audit logs tracking every mark edit, receipt cancellation, or role change',
    ],
    previewTitle: 'Principal Command Console',
    metrics: [
      { label: 'Active Learners', val: '2,840' },
      { label: 'Fee Collected', val: '₹18.4L' },
      { label: 'Pending TCs', val: '12' },
    ],
  },
  {
    id: 'faculty',
    icon: BookOpen,
    name: 'Faculty & HODs',
    headline: '10-Second Roll Call & Streamlined Marks Entry',
    summary:
      'Built to save teaching hours. Faculty mark period-wise attendance on mobile, upload lesson plans, grade assignments, and submit internal/practical marks for HOD moderation.',
    highlights: [
      'One-tap present/absent grid with automatic WhatsApp alerts for absentees',
      'Unit-wise syllabus tracker & personal timetable with substitution notifications',
      'Configurable CBCS / CBSE marks entry with lock-and-verify workflow',
    ],
    previewTitle: 'Faculty Academic Workspace',
    metrics: [
      { label: 'Today Classes', val: '4' },
      { label: 'Marks Locked', val: '86%' },
      { label: 'Syllabus Done', val: '92%' },
    ],
  },
  {
    id: 'student',
    icon: GraduationCap,
    name: 'Student Portal',
    headline: 'Timetable, Attendance, LMS & Digital Transcripts',
    summary:
      'A clean, distraction-free hub where school and college students track subject attendance percentages, download study notes, submit assignments, and access QR-verified hall tickets.',
    highlights: [
      'Live subject-wise attendance bars with 75% eligibility alerts',
      'Semester SGPA/CGPA history and downloadable provisional marksheets',
      'QR-verified exam hall tickets and assignment deadline tracker',
    ],
    previewTitle: 'Student Learner Hub',
    metrics: [
      { label: 'CGPA', val: '8.92' },
      { label: 'Attendance', val: '91.4%' },
      { label: 'Credits', val: '22 / 22' },
    ],
  },
  {
    id: 'parent',
    icon: Users,
    name: 'Parent (Multi-Child)',
    headline: 'One Login for All Siblings, Instant UPI Fee Pay',
    summary:
      'Parents with multiple children across K-12 or degree programs switch profiles in one tap, pay fees via UPI/Razorpay, receive instant gate-entry alerts, and track school buses live.',
    highlights: [
      'Unified multi-child switcher under a single verified mobile number',
      '2-tap UPI / Card fee checkout with instant GST PDF receipts',
      'Automated WhatsApp absence alerts, PTM slots, and live GPS bus ETA',
    ],
    previewTitle: 'Parent Family Connect',
    metrics: [
      { label: 'Linked Wards', val: '2' },
      { label: 'Next Fee Due', val: '₹14,500' },
      { label: 'Bus 07 ETA', val: '4 mins' },
    ],
  },
  {
    id: 'accountant',
    icon: Calculator,
    name: 'Accountant & Finance',
    headline: 'Zero-Leakage Fee Ledgers & Tally-Ready Exports',
    summary:
      'Empower finance officers with automated installment schedules, concession approvals, Razorpay/Cashfree webhook reconciliation, and one-click defaulter follow-ups.',
    highlights: [
      'Automated late-fee calculation, sibling discounts, and RTE/merit scholarships',
      'Instant reconciliation of online UPI/card settlements vs. counter cash/cheques',
      'GST-compliant receipts and Tally-compatible daybook & ledger exports',
    ],
    previewTitle: 'Finance Reconciliation Desk',
    metrics: [
      { label: 'Online Share', val: '91.4%' },
      { label: 'Concessions', val: '₹1.9L' },
      { label: 'Staff Paid', val: '186/186' },
    ],
  },
  {
    id: 'superadmin',
    icon: Building2,
    name: 'Super Admin (Multi-Campus)',
    headline: 'Master Governance Across Every Trust Campus',
    summary:
      'Built for educational trusts, societies, and university groups running multiple campuses. Switch tenants in one click and compare admissions, fee inflows, and attendance across branches.',
    highlights: [
      'Strict PostgreSQL Row-Level Security (RLS) tenant isolation per campus',
      'Consolidated trust-wide financial & admissions velocity dashboards',
      'Centralized policy templates for grading scales, fee heads, and HR rules',
    ],
    previewTitle: 'Multi-Campus Master Console',
    metrics: [
      { label: 'Campuses', val: '4 Active' },
      { label: 'Total Learners', val: '11,420' },
      { label: 'Uptime SLA', val: '99.9%' },
    ],
  },
];

export function PortalsPage({ onOpenDemo }: PortalsPageProps) {
  const [selectedId, setSelectedId] = useState(portalDetails[0].id);
  const current = portalDetails.find((p) => p.id === selectedId) ?? portalDetails[0];
  const Icon = current.icon;

  return (
    <>
      <section className="mx-auto max-w-(--container-page) px-5 pt-12 pb-10 md:px-10 lg:pt-16 xl:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-3 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
            6 Dedicated Portals
          </span>
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
            Tailored Workspaces for Every Campus Stakeholder
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#475569] sm:text-lg">
            Select any role below to explore its dedicated capabilities, permissions, and live operational preview.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[310px_1fr]">
          <div className="flex flex-col gap-2.5">
            {portalDetails.map((p) => {
              const PIcon = p.icon;
              const active = p.id === selectedId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl px-5 py-4 text-left transition-all ${
                    active
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'bg-white text-[#0F172A] hover:bg-white/80'
                  }`}
                >
                  <PIcon className={`h-5 w-5 shrink-0 ${active ? 'text-[#60A5FA]' : 'text-[#1E3A8A]'}`} aria-hidden="true" />
                  <span className="text-sm font-semibold">{p.name}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="rounded-[2rem] bg-white p-7 sm:p-10"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold text-[#1E3A8A]">
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {current.name}
            </div>
            <h2 className="mb-3 text-2xl font-bold text-[#0F172A] sm:text-3xl">
              {current.headline}
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-[#475569] sm:text-base">
              {current.summary}
            </p>

            <ul className="mb-8 space-y-3">
              {current.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#EEF2FF] text-[#2563EB]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-[1.5rem] bg-[#F4F4F4] p-5">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 text-xs font-bold text-[#0F172A] sm:text-sm">
                <span>{current.previewTitle}</span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#059669]">
                  Live Role View
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {current.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-white p-4">
                    <div className="text-xs text-slate-500">{m.label}</div>
                    <div className="tabular-nums mt-1 text-lg font-bold text-[#0F172A] sm:text-xl">{m.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
              >
                Request Portal Walkthrough <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <CtaBanner onOpenDemo={onOpenDemo} />
    </>
  );
}
