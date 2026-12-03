import { useState } from 'react';
import { Link } from 'react-router-dom';

type FilterKey = 'all' | 'academics' | 'attendance' | 'finance';

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Modules [18]' },
  { key: 'academics', label: 'Admissions & SIS [6]' },
  { key: 'attendance', label: 'Attendance & Exams [6]' },
  { key: 'finance', label: 'Finance & HR [6]' },
];

const cards = [
  {
    cat: 'attendance',
    tag: '— AY 2026–27',
    title: 'Biometric & CBCS Gradebook Engine',
    metric: '94.6% Live Sync • 2,610 Hall Tickets',
  },
  {
    cat: 'finance',
    tag: '— Razorpay + Tally',
    title: 'Zero-Leakage UPI Fee & Staff Payroll',
    metric: '₹18.4L Collected • 186 Staff Paid',
  },
  {
    cat: 'academics',
    tag: '— Campus Ops',
    title: 'GPS Transport, Library & Parent App',
    metric: '24 Buses Live • Multi-Child Login',
  },
];

export function ModulesExplorer() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const visible = filter === 'all' ? cards : cards.filter((c) => c.cat === filter);

  return (
    <section id="work" className="px-2 py-2 sm:px-4 sm:py-4">
      <div className="panel-dark mx-auto max-w-(--container-panel) overflow-hidden rounded-[2rem] px-5 py-16 md:px-10 lg:pt-[4.25rem] lg:pb-[5.5rem] xl:px-20">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem]">
            Real-world campus workflows unified in one cloud ERP.
          </h2>

          {/* Single-Row 4 Filter Pills (Exact MAC #work row) */}
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`cursor-pointer rounded-full border px-5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                      : 'border-white/25 bg-transparent text-slate-200 hover:border-white/50 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* MAC Horizontal Showcase Strip: 1st Card is a Perfect Circle + Rounded Rectangle Cards */}
        <div className="no-scrollbar flex flex-col items-center gap-6 lg:flex-row lg:items-stretch lg:overflow-x-auto lg:pb-2">
          {/* Card 1: Perfect Circle with Centered Circular "See Details" Button */}
          <div className="relative flex h-[310px] w-[310px] shrink-0 items-center justify-center rounded-full border-4 border-white/15 bg-gradient-to-br from-[#1E3A8A] via-[#172554] to-[#0F172A] p-6 text-center shadow-xl sm:h-[340px] sm:w-[340px]">
            <Link
              to="/features"
              className="grid h-28 w-28 place-items-center rounded-full bg-[#2563EB] text-xs font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1D4ED8]"
            >
              See Details
            </Link>
          </div>

          {/* Rounded Rectangular Cards */}
          {visible.map((card) => (
            <article
              key={card.title}
              className="flex min-h-[310px] w-full flex-col justify-between rounded-[1.5rem] border-4 border-white/15 bg-gradient-to-br from-white/10 to-white/4 p-7 backdrop-blur-xs transition-colors hover:border-white/30 lg:w-[360px] lg:shrink-0"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-blue-200">{card.tag}</span>
                <span className="tabular-nums rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  {card.metric}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold leading-snug text-white">{card.title}</h3>
                <Link
                  to="/features"
                  className="mt-3 inline-block text-xs font-semibold text-blue-200 underline underline-offset-4 hover:text-white"
                >
                  See Details &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
