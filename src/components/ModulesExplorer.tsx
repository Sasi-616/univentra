import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

const modules = [
  {
    id: 'academics',
    label: 'Admissions & SIS',
    eyebrow: 'Admissions to Alumni',
    title: 'Paperless Admissions & Academic Planning',
    description:
      'Capture enquiries, collect application fees online, verify documents, and promote students into sections or CBCS semesters without re-entering a single field.',
    checks: [
      ['Online Admissions & Enquiries:', 'Custom application forms, merit-list publishing, and instant seat confirmation.'],
      ['Student Information System (SIS):', 'Complete 360° academic profiles, APAAR/ABC ID fields, and document vault.'],
      ['Conflict-Free Timetable Builder:', 'Automated teacher-room-slot allocation with instant substitution alerts.'],
      ['Syllabus & Lesson Plans:', 'Track unit-wise syllabus completion across sections and university departments.'],
    ],
    cardTitle: 'Admission Pipeline • AY 2026–27',
    cardBadge: 'Live Portal',
    stats: [
      { label: 'Applications', val: '1,420', tone: 'text-slate-900' },
      { label: 'Verified', val: '1,185', tone: 'text-slate-900' },
      { label: 'Enrolled', val: '964', tone: 'text-semantic-emerald' },
    ],
    items: [
      { title: 'Aarav Sharma', sub: 'B.Tech CSE • Merit Rank #14', badge: 'Seat Confirmed', ok: true },
      { title: 'Diya Nair', sub: 'Grade XI Science • CBSE', badge: 'Docs Verified', ok: true },
      { title: 'Rohan Kulkarni', sub: 'BBA Semester I • Transfer', badge: 'Fee Pending', ok: false },
    ],
  },
  {
    id: 'attendance',
    label: 'Attendance & Exams',
    eyebrow: 'Real-Time Tracking & Grading',
    title: 'Biometric Attendance & CBCS / CBSE Examinations',
    description:
      'Automate daily and period-wise attendance with instant parent WhatsApp alerts, and publish error-free hall tickets, marksheets, and CGPA transcripts.',
    checks: [
      ['Biometric, RFID & QR Attendance:', 'Native hardware sync plus 10-second mobile roll call for faculty.'],
      ['Hall Tickets & Seating Plans:', 'Auto-generate QR admit cards gated by attendance & fee clearance.'],
      ['Marks Entry & Moderation:', 'Configurable internal/external weightage, practicals, and HOD approval workflows.'],
      ['GPA / CGPA & Revaluation:', 'Supports CBSE scholastic grades, University CBCS credits, and grace marks.'],
    ],
    cardTitle: 'Exam & Gradebook Engine',
    cardBadge: 'CBCS + CBSE',
    stats: [
      { label: 'Hall Tickets', val: '2,610', tone: 'text-slate-900' },
      { label: 'Marks Locked', val: '98.4%', tone: 'text-semantic-emerald' },
      { label: 'Pass Rate', val: '96.8%', tone: 'text-slate-900' },
    ],
    items: [
      { title: 'CS401 • Data Structures', sub: 'Internal 30 + External 70', badge: 'SGPA Published', ok: true },
      { title: 'Grade 10 • Pre-Board II', sub: '5 Subjects + Co-Scholastic', badge: 'Report Cards Ready', ok: true },
      { title: 'Revaluation Window', sub: '6 applications in review', badge: 'HOD Review', ok: false },
    ],
  },
  {
    id: 'finance',
    label: 'Fees & Staff HR',
    eyebrow: 'Audit-Ready Accounting & Payroll',
    title: 'Automated Fee Ledgers & Institutional HR Payroll',
    description:
      'Eliminate cash leakage and manual Excel reconciliations. Collect tuition, hostel, and transport fees online while running compliant staff payroll in minutes.',
    checks: [
      ['Flexible Fee Ledgers:', 'Installment schedules, RTE/merit scholarships, sibling discounts, and auto-fine rules.'],
      ['Instant Online Payments:', 'UPI, NetBanking, Cards via Razorpay/Cashfree with auto-generated GST receipts.'],
      ['Staff Payroll & Payslips:', 'Attendance-linked salary runs, PF/ESI/TDS deductions, and bank transfer sheets.'],
      ['Leave & Appraisal Workflows:', 'Configurable CL/EL/DL balances with multi-level Principal/HOD approvals.'],
    ],
    cardTitle: 'Fee & Payroll Reconciliation',
    cardBadge: 'Tally Export Ready',
    stats: [
      { label: 'UPI / Online', val: '₹14.8L', tone: 'text-semantic-emerald' },
      { label: 'Concessions', val: '₹1.9L', tone: 'text-slate-900' },
      { label: 'Staff Paid', val: '186/186', tone: 'text-slate-900' },
    ],
    items: [
      { title: 'Term 2 Tuition • Batch 2026', sub: 'Razorpay Auto-Webhook #RZP-9821', badge: 'Settled', ok: true },
      { title: 'Monthly Payroll • 186 Staff', sub: 'PF, PT & TDS auto-computed', badge: 'Payslips Sent', ok: true },
      { title: 'Overdue Reminders (WhatsApp)', sub: '42 parents notified automatically', badge: 'Scheduled', ok: false },
    ],
  },
  {
    id: 'campus',
    label: 'Campus Ops & LMS',
    eyebrow: 'Connected Campus Ecosystem',
    title: 'Library, GPS Transport, Hostel & Dedicated Portals',
    description:
      'Extend ERP control beyond classrooms with barcode library circulation, live bus tracking, hostel room allocation, and mobile-ready portals for every stakeholder.',
    checks: [
      ['Barcode Library Management:', 'ISBN cataloging, issue/return limits, OPAC search, and overdue fine sync.'],
      ['GPS Transport & Routes:', 'Route-stop mapping, vehicle compliance alerts, and live bus ETA for parents.'],
      ['Hostel, Mess & Inventory:', 'Bed/room allocation, mess billing, and central store purchase-order tracking.'],
      ['Parent & Student Portals:', 'Circulars, homework, fee receipts, and PTM booking in one unified login.'],
    ],
    cardTitle: 'Campus Services Monitor',
    cardBadge: 'All Systems Go',
    stats: [
      { label: 'Active Buses', val: '24 / 24', tone: 'text-slate-900' },
      { label: 'Hostel Beds', val: '480/510', tone: 'text-slate-900' },
      { label: 'Books Issued', val: '1,140', tone: 'text-semantic-emerald' },
    ],
    items: [
      { title: 'Route 07 • Indiranagar Express', sub: '42 Students • On Schedule', badge: 'GPS Live', ok: true },
      { title: 'Block B • Boys Hostel', sub: 'Mess Attendance Synced', badge: '94% Occupied', ok: true },
      { title: 'Science Lab Inventory', sub: 'Reorder alert: Titration Kits', badge: 'Low Stock', ok: false },
    ],
  },
];

export function ModulesExplorer() {
  const [activeId, setActiveId] = useState(modules[0].id);
  const current = modules.find((m) => m.id === activeId) ?? modules[0];

  return (
    <section id="modules" className="px-2 py-2 sm:px-4 sm:py-4">
      <div className="panel-indigo mx-auto max-w-(--container-panel) overflow-hidden rounded-[2rem] px-5 py-16 md:px-10 xl:px-16 xl:py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-200">
            18+ Integrated Modules
          </span>
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
            Explore Every Campus Workflow in One Suite
          </h2>
          <p className="mt-3.5 text-base text-slate-300 sm:text-lg">
            Switch between functional pillars to inspect how UNIVENTRA handles day-to-day operations for schools, colleges, and universities.
          </p>
        </div>

        {/* Category Pill Tabs */}
        <div className="mb-8 flex justify-center">
          <div
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-white/15 bg-white/8 p-1.5 backdrop-blur-xs"
            role="tablist"
            aria-label="ERP Module Categories"
          >
            {modules.map((mod) => {
              const active = mod.id === activeId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(mod.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {mod.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            role="tabpanel"
            className="rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-xs sm:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
              <div>
                <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-blue-300">
                  {current.eyebrow}
                </span>
                <h3 className="mb-3 text-2xl font-bold text-white">{current.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {current.description}
                </p>

                <ul className="space-y-3">
                  {current.checks.map(([lead, rest]) => (
                    <li key={lead} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-300">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>
                        <strong className="font-semibold text-white">{lead}</strong> {rest}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-700 shadow-xl">
                <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3.5 text-xs font-bold text-slate-900 sm:text-sm">
                  <span>{current.cardTitle}</span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-semantic-emerald">
                    {current.cardBadge}
                  </span>
                </div>

                <div className="mb-4 grid grid-cols-3 gap-2.5">
                  {current.stats.map((st) => (
                    <div key={st.label} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <span className="block text-[11px] text-slate-500">{st.label}</span>
                      <strong className={`tabular-nums text-base font-bold sm:text-lg ${st.tone}`}>
                        {st.val}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  {current.items.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                    >
                      <div>
                        <strong className="block text-xs font-semibold text-slate-900 sm:text-[13px]">
                          {item.title}
                        </strong>
                        <span className="text-[11px] text-slate-500">{item.sub}</span>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                          item.ok
                            ? 'bg-emerald-50 text-semantic-emerald'
                            : 'bg-amber-50 text-semantic-amber'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
