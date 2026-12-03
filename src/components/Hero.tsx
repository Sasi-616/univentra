import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MessageSquare, IndianRupee } from 'lucide-react';

interface HeroProps {
  onOpenDemo: (plan?: string) => void;
}

type RoleKey = 'admin' | 'faculty' | 'student' | 'parent';

const roles: { key: RoleKey; label: string }[] = [
  { key: 'admin', label: 'Admin' },
  { key: 'faculty', label: 'Faculty' },
  { key: 'student', label: 'Student' },
  { key: 'parent', label: 'Parent' },
];

export function Hero({ onOpenDemo }: HeroProps) {
  const [activeRole, setActiveRole] = useState<RoleKey>('admin');
  const [facultyPeriods, setFacultyPeriods] = useState([
    { id: 1, slot: '09:15 AM • Data Structures', batch: 'B.Tech CSE - A', marked: true, count: '58/60' },
    { id: 2, slot: '11:30 AM • Database Systems', batch: 'B.Tech CSE - B', marked: false, count: '60/60' },
  ]);
  const [activeChild, setActiveChild] = useState<'diya' | 'arjun'>('diya');

  const toggleAttendance = (id: number) => {
    setFacultyPeriods((prev) =>
      prev.map((p) => (p.id === id ? { ...p, marked: !p.marked } : p))
    );
  };

  return (
    <section id="top" className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-14 lg:flex-row lg:items-center lg:gap-12">
          {/* Left Column (52% width) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="w-full lg:w-[52%]"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-1.5 text-xs font-semibold text-[#1E3A8A]">
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
              Education. Administration. Connected.
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] leading-[1.12] sm:text-5xl lg:text-[56px]">
              Run Every Campus Operation From One Connected ERP.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#475569]">
              UNIVENTRA replaces fragmented spreadsheets, paper registers, and disconnected tools with a single multi-tenant cloud platform for schools, colleges, and universities.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenDemo()}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
              >
                Book Free Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                to="/features"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
              >
                Explore Features
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-500 sm:text-[13px]">
              <span>&#10003; Multi-Campus Ready</span>
              <span>&#10003; CBSE / ICSE / CBCS</span>
              <span>&#10003; Razorpay &amp; WhatsApp</span>
            </div>
          </motion.div>

          {/* Right Column (48% width — 3 Overlapping Coded UI Cards) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="relative w-full lg:w-[48%]"
            aria-label="UNIVENTRA Layered Dashboard Preview"
          >
            {/* Top-Right Floating Stat Pill Card */}
            <div className="absolute -top-6 -right-2 z-20 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:flex sm:items-center sm:gap-3 lg:-right-4">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-50 text-[#059669]">
                <IndianRupee className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-500">UPI / Razorpay Fee Settlement</div>
                <div className="tabular-nums text-xs font-bold text-[#059669]">
                  +₹1,42,500 Today &bull; Verified
                </div>
              </div>
            </div>

            {/* Main Card */}
            <div className="relative z-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(30,58,138,0.12)]">
              {/* Main Card Header with Interactive Role-Switcher Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
                <div className="text-xs font-bold text-[#0F172A]">
                  UNIVENTRA Command Overview
                </div>
                <div className="flex gap-1" role="tablist" aria-label="Portal Role Switcher">
                  {roles.map((r) => {
                    const active = activeRole === r.key;
                    return (
                      <button
                        key={r.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveRole(r.key)}
                        className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                          active
                            ? 'bg-[#2563EB] text-white shadow-xs'
                            : 'bg-white text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="min-h-[300px] p-5">
                <AnimatePresence mode="wait">
                  {activeRole === 'admin' && (
                    <motion.div
                      key="admin"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                    >
                      <div className="mb-4 grid grid-cols-3 gap-2.5">
                        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                          <div className="text-[11px] text-slate-500">Students</div>
                          <div className="tabular-nums text-lg font-bold text-[#0F172A]">2,840</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                          <div className="text-[11px] text-slate-500">Attendance</div>
                          <div className="tabular-nums text-lg font-bold text-[#059669]">94.6%</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                          <div className="text-[11px] text-slate-500">Collected</div>
                          <div className="tabular-nums text-lg font-bold text-[#1E3A8A]">₹18.4L</div>
                        </div>
                      </div>

                      <div className="overflow-hidden rounded-xl border border-slate-200">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-slate-200 bg-[#F8FAFC] text-slate-500">
                            <tr>
                              <th className="px-3.5 py-2 font-semibold">Campus Queue</th>
                              <th className="px-3.5 py-2 font-semibold">Status</th>
                              <th className="px-3.5 py-2 font-semibold">Amount</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 bg-white">
                            <tr>
                              <td className="px-3.5 py-2.5 font-medium text-slate-900">Grade 10 &bull; Term 2 Fee</td>
                              <td className="px-3.5 py-2.5"><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#059669]">Paid</span></td>
                              <td className="tabular-nums px-3.5 py-2.5">₹6,42,000</td>
                            </tr>
                            <tr>
                              <td className="px-3.5 py-2.5 font-medium text-slate-900">B.Tech CSE &bull; Sem IV</td>
                              <td className="px-3.5 py-2.5"><span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-[#059669]">Settled</span></td>
                              <td className="tabular-nums px-3.5 py-2.5">₹8,15,500</td>
                            </tr>
                            <tr>
                              <td className="px-3.5 py-2.5 font-medium text-slate-900">TC Approval #408</td>
                              <td className="px-3.5 py-2.5"><span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-[#D97706]">Pending</span></td>
                              <td className="tabular-nums px-3.5 py-2.5">Cleared</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </motion.div>
                  )}

                  {activeRole === 'faculty' && (
                    <motion.div
                      key="faculty"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="space-y-3"
                    >
                      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
                        <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-700">
                          <span>Internal Marks Entry Progress</span>
                          <span className="tabular-nums text-[#1E3A8A]">86%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200">
                          <div className="h-full w-[86%] rounded-full bg-[#2563EB]" />
                        </div>
                      </div>
                      <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-xs">
                        {facultyPeriods.map((p) => (
                          <div key={p.id} className="flex items-center justify-between px-3.5 py-3">
                            <div>
                              <strong className="block text-slate-900">{p.slot}</strong>
                              <span className="text-[11px] text-slate-500">{p.batch}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleAttendance(p.id)}
                              className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold ${
                                p.marked ? 'bg-emerald-50 text-[#059669]' : 'bg-amber-50 text-[#D97706]'
                              }`}
                            >
                              {p.marked ? `Marked (${p.count})` : 'Take Roll Call'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeRole === 'student' && (
                    <motion.div
                      key="student"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                          <div className="text-[11px] text-slate-500">Semester CGPA</div>
                          <div className="tabular-nums text-xl font-bold text-[#1E3A8A]">8.92</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                          <div className="text-[11px] text-slate-500">Hall Ticket</div>
                          <div className="mt-1 text-xs font-bold text-[#059669]">QR Verified</div>
                        </div>
                      </div>
                      <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-xs">
                        <div>
                          <div className="mb-1 flex justify-between font-semibold">
                            <span>CS401 &bull; Data Structures</span>
                            <span className="tabular-nums text-[#059669]">95%</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100">
                            <div className="h-full w-[95%] rounded-full bg-[#059669]" />
                          </div>
                        </div>
                        <div>
                          <div className="mb-1 flex justify-between font-semibold">
                            <span>MA402 &bull; Discrete Math</span>
                            <span className="tabular-nums text-[#DC2626]">72% (Alert)</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100">
                            <div className="h-full w-[72%] rounded-full bg-[#DC2626]" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeRole === 'parent' && (
                    <motion.div
                      key="parent"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">Switch Child</span>
                        <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-0.5">
                          <button
                            type="button"
                            onClick={() => setActiveChild('diya')}
                            className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                              activeChild === 'diya' ? 'bg-[#1E3A8A] text-white' : 'text-slate-600'
                            }`}
                          >
                            Diya (9th)
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveChild('arjun')}
                            className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                              activeChild === 'arjun' ? 'bg-[#1E3A8A] text-white' : 'text-slate-600'
                            }`}
                          >
                            Arjun (B.Com)
                          </button>
                        </div>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs text-slate-500">Fee Due (UPI Ready)</span>
                          <span className="tabular-nums text-xl font-bold text-slate-900">
                            {activeChild === 'diya' ? '₹14,500' : '₹21,800'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenDemo('Professional')}
                          className="mt-3 w-full cursor-pointer rounded-full bg-[#2563EB] py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                        >
                          Pay via UPI / Razorpay
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom-Left Floating Alert Card */}
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg sm:absolute sm:-bottom-6 sm:-left-6 sm:z-20 sm:mt-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#EEF2FF] text-[#1E3A8A]">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-900">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  Automated WhatsApp Parent Alert
                </div>
                <div className="text-[11px] text-slate-500">Attendance &amp; Fee Receipt Sent</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
