import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type FilterKey = 'all' | 'academics' | 'attendance' | 'finance' | 'campus';

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Modules [18]' },
  { key: 'academics', label: 'Admissions & SIS [6]' },
  { key: 'attendance', label: 'Attendance & Exams [4]' },
  { key: 'finance', label: 'Finance & HR [4]' },
  { key: 'campus', label: 'Campus & Portals [4]' },
];

const showcaseCards = [
  {
    cat: 'academics',
    tag: 'Academics & SIS • AY 2026–27',
    title: 'Paperless Admissions, Student 360° & Timetable Builder',
    metric: '1,420 Applications • 0 Slot Conflicts',
    desc: 'Custom enquiry forms, merit-list publishing, APAAR/ABC ID vault, and conflict-free faculty timetable allocation.',
  },
  {
    cat: 'attendance',
    tag: 'Attendance & Exams • CBCS + CBSE',
    title: 'Biometric / RFID Roll Call & Automated CGPA Gradebook',
    metric: '94.6% Live Sync • 2,610 Hall Tickets',
    desc: 'eSSL & Hikvision punch sync, 10-second mobile roll call, QR admit cards, and SGPA/CGPA moderation.',
  },
  {
    cat: 'finance',
    tag: 'Finance & HR • Tally Ready',
    title: 'Zero-Leakage UPI Fee Ledgers & Staff Payroll Engine',
    metric: '₹18.4L Collected • 186 Staff Paid',
    desc: 'Razorpay & Cashfree AutoPay webhooks, instant GST receipts, scholarship rules, and PF/ESI/TDS payroll.',
  },
  {
    cat: 'campus',
    tag: 'Campus Ops • 6 Portals',
    title: 'GPS Transport, Barcode Library, Hostel & Parent App',
    metric: '24 Buses Live • Multi-Child Login',
    desc: 'Live bus ETA tracking, ISBN circulation, hostel mess billing, and QR-verified Transfer Certificates.',
  },
];

export function ModulesExplorer() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const visible = filter === 'all' ? showcaseCards : showcaseCards.filter((c) => c.cat === filter);

  return (
    <section id="work" className="px-2 py-2 sm:px-4 sm:py-4">
      <div className="panel-dark mx-auto max-w-(--container-panel) overflow-hidden rounded-[2rem] px-5 py-16 md:px-10 lg:py-20 xl:px-20">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
            Real-world campus workflows unified in one cloud platform.
          </h2>

          {/* MAC Filter Pill Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                      : 'border-white/20 bg-white/5 text-slate-300 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Showcase Cards (MAC #work card rhythm) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((card) => (
            <article
              key={card.title}
              className="flex flex-col justify-between rounded-[1.5rem] border border-white/12 bg-white/6 p-7 transition-colors hover:bg-white/10"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-blue-300">{card.tag}</span>
                  <span className="tabular-nums rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    {card.metric}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white sm:text-2xl">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{card.desc}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <Link
                  to="/features"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-blue-300"
                >
                  See Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/portals"
                  className="text-xs font-semibold text-slate-300 underline underline-offset-4 hover:text-white"
                >
                  Explore Portals
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
