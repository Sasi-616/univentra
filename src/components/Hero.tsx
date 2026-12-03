import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Lock, CheckCircle2, ShieldCheck } from 'lucide-react';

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
  const [academicYear, setAcademicYear] = useState('2026–27');
  const [campus, setCampus] = useState('Main Campus');
  const [facultyPeriods, setFacultyPeriods] = useState([
    { id: 1, slot: '09:15 AM • Data Structures', batch: 'B.Tech CSE - A • Room 302', marked: true, count: '58/60' },
    { id: 2, slot: '11:30 AM • Database Systems', batch: 'B.Tech CSE - B • Room 204', marked: false, count: '60/60' },
    { id: 3, slot: '02:00 PM • Algorithm Lab', batch: 'CSE Lab 2 • Batch B1', marked: false, count: '30/30' },
  ]);
  const [activeChild, setActiveChild] = useState<'diya' | 'arjun'>('diya');

  const toggleAttendance = (id: number) => {
    setFacultyPeriods((prev) =>
      prev.map((p) => (p.id === id ? { ...p, marked: !p.marked } : p))
    );
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:44px_44px] opacity-45 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_35%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-700/15 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700 sm:text-[13px]">
            <span className="h-2 w-2 rounded-full bg-brand-600" aria-hidden="true" />
            Built for Schools, Colleges &amp; Universities &bull; Powered by Shanix
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            One Connected ERP for Every Campus Operation.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Replace disconnected spreadsheets, paper registers, and legacy software. UNIVENTRA unifies admissions, attendance, examinations, fees, HR, and parent communication in one multi-tenant cloud platform.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700-cta hover:shadow-md sm:text-[15px]"
            >
              Request Institutional Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="#modules"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50 sm:text-[15px]"
            >
              Explore 18+ Modules
            </a>
          </div>

          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 sm:text-[13px]">
            <span>Multi-Campus Ready</span>
            <span className="text-slate-300" aria-hidden="true">&bull;</span>
            <span>CBSE / ICSE / University CBCS</span>
            <span className="text-slate-300" aria-hidden="true">&bull;</span>
            <span>Razorpay &amp; WhatsApp Integrated</span>
          </p>
        </motion.div>

        {/* Interactive UNIVENTRA Live Portal Preview */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
          className="mt-12 sm:mt-14"
          aria-label="Interactive UNIVENTRA Live Portal Preview"
        >
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_48px_-12px_rgba(30,58,138,0.14),0_8px_20px_-6px_rgba(15,23,42,0.06)]">
            {/* Browser Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              </div>

              <div className="tabular-nums inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs text-slate-500">
                <Lock className="h-3 w-3 text-semantic-emerald" aria-hidden="true" />
                <span>erp.univentra.in / st-xaviers</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="hero-ay" className="sr-only">Academic Year</label>
                <select
                  id="hero-ay"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                >
                  <option value="2026–27">Academic Year: 2026–27</option>
                  <option value="2025–26">Academic Year: 2025–26</option>
                </select>
                <label htmlFor="hero-campus" className="sr-only">Campus</label>
                <select
                  id="hero-campus"
                  value={campus}
                  onChange={(e) => setCampus(e.target.value)}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-brand-900"
                >
                  <option value="Main Campus">Campus: Main Campus</option>
                  <option value="North Campus">Campus: North Campus</option>
                  <option value="Engineering Wing">Campus: Engineering Wing</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[235px_1fr]">
              {/* Sidebar Role Switcher */}
              <aside className="flex flex-col gap-4 border-b border-slate-200 bg-slate-50 p-4 lg:border-r lg:border-b-0">
                <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3.5">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-900 text-xs font-bold text-white">
                    SX
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-slate-900">St. Xavier's Group</div>
                    <div className="text-xs text-slate-500">{campus} &bull; {academicYear}</div>
                  </div>
                </div>

                <div>
                  <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Switch Portal View
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-1" role="tablist" aria-label="Portal Role Switcher">
                    {roles.map((r) => {
                      const active = activeRole === r.key;
                      return (
                        <button
                          key={r.key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveRole(r.key)}
                          className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-all sm:text-[13px] ${
                            active
                              ? 'border-slate-200 bg-white text-brand-900 shadow-xs'
                              : 'border-transparent text-slate-600 hover:bg-white hover:text-slate-900'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              active ? 'bg-brand-600' : 'bg-slate-300'
                            }`}
                          />
                          {r.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-auto hidden flex-col gap-1.5 border-t border-slate-200 pt-3 text-xs text-slate-600 lg:flex">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-semantic-emerald" aria-hidden="true" />
                    <span>WhatsApp API Online</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-semantic-emerald" aria-hidden="true" />
                    <span>Razorpay Auto-Sync</span>
                  </div>
                </div>
              </aside>

              {/* Dynamic Portal Canvas */}
              <div className="min-h-[360px] p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  {activeRole === 'admin' && (
                    <motion.div
                      key="admin"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                    >
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                            Principal &amp; Admin Command Center
                          </h2>
                          <p className="text-xs text-slate-500 sm:text-[13px]">
                            Real-time campus telemetry across 64 classes &amp; 14 departments
                          </p>
                        </div>
                        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                          {campus} &bull; {academicYear}
                        </span>
                      </div>

                      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-xs font-medium text-slate-500">Active Students</div>
                          <div className="tabular-nums mt-1 text-xl font-bold text-slate-900">2,840</div>
                          <div className="mt-1 text-[11px] font-semibold text-semantic-emerald">+118 new admissions</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-xs font-medium text-slate-500">Today's Attendance</div>
                          <div className="tabular-nums mt-1 text-xl font-bold text-slate-900">94.6%</div>
                          <div className="mt-1 text-[11px] font-semibold text-semantic-emerald">RFID &amp; Biometric synced</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-xs font-medium text-slate-500">Fee Collected</div>
                          <div className="tabular-nums mt-1 text-xl font-bold text-slate-900">₹18.4L</div>
                          <div className="mt-1 text-[11px] font-semibold text-brand-700">91.2% of target due</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-xs font-medium text-slate-500">Pending TCs</div>
                          <div className="tabular-nums mt-1 text-xl font-bold text-slate-900">12</div>
                          <div className="mt-1 text-[11px] font-semibold text-semantic-amber">4 awaiting Principal sign</div>
                        </div>
                      </div>

                      <div className="overflow-hidden rounded-xl border border-slate-200">
                        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-900">
                          <span>Live Approval Queue &amp; Fee Snapshot</span>
                          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-semantic-emerald">
                            Auto-Reconciled
                          </span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs sm:text-[13px]">
                            <thead className="border-b border-slate-200 bg-white text-slate-500">
                              <tr>
                                <th className="px-4 py-2.5 font-semibold">Request / Batch</th>
                                <th className="px-4 py-2.5 font-semibold">Department</th>
                                <th className="px-4 py-2.5 font-semibold">Status</th>
                                <th className="px-4 py-2.5 font-semibold">Metric</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                              <tr>
                                <td className="px-4 py-2.5 font-medium text-slate-900">Transfer Certificate #TC-408</td>
                                <td className="px-4 py-2.5">Grade 10 &bull; CBSE</td>
                                <td className="px-4 py-2.5">
                                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-semantic-amber">
                                    Pending Sign
                                  </span>
                                </td>
                                <td className="tabular-nums px-4 py-2.5">Fee Cleared</td>
                              </tr>
                              <tr>
                                <td className="px-4 py-2.5 font-medium text-slate-900">Razorpay Batch #RZP-9821</td>
                                <td className="px-4 py-2.5">B.Tech CSE &bull; Sem IV</td>
                                <td className="px-4 py-2.5">
                                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-semantic-emerald">
                                    Settled
                                  </span>
                                </td>
                                <td className="tabular-nums px-4 py-2.5">₹8,15,500</td>
                              </tr>
                              <tr>
                                <td className="px-4 py-2.5 font-medium text-slate-900">Faculty Duty Leave (2 days)</td>
                                <td className="px-4 py-2.5">Dept. of Physics</td>
                                <td className="px-4 py-2.5">
                                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-semantic-emerald">
                                    HOD Approved
                                  </span>
                                </td>
                                <td className="tabular-nums px-4 py-2.5">Sub Assigned</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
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
                    >
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                            Faculty &amp; HOD Academic Workspace
                          </h2>
                          <p className="text-xs text-slate-500 sm:text-[13px]">
                            Dr. Meera Iyer &bull; Dept. of Computer Science &amp; Engineering
                          </p>
                        </div>
                        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                          Internal Marks: 86% Locked
                        </span>
                      </div>

                      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                            <span>Internal Marks Entry Progress</span>
                            <span className="tabular-nums text-brand-900">86%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                            <div className="h-full w-[86%] rounded-full bg-brand-600" />
                          </div>
                          <p className="mt-2 text-xs text-slate-500">CS401 &amp; CS403 submitted to Controller of Exams</p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
                            <span>Syllabus Coverage (Term 2)</span>
                            <span className="tabular-nums text-semantic-emerald">92%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                            <div className="h-full w-[92%] rounded-full bg-semantic-emerald" />
                          </div>
                          <p className="mt-2 text-xs text-slate-500">42 of 46 lesson plan units completed</p>
                        </div>
                      </div>

                      <div className="overflow-hidden rounded-xl border border-slate-200">
                        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-900">
                          <span>Today's Period Schedule (Click status to toggle)</span>
                          <span className="text-[11px] font-medium text-slate-500">10-Sec Roll Call</span>
                        </div>
                        <div className="divide-y divide-slate-100 bg-white text-xs sm:text-[13px]">
                          {facultyPeriods.map((p) => (
                            <div key={p.id} className="flex items-center justify-between px-4 py-3">
                              <div>
                                <strong className="text-slate-900">{p.slot}</strong>
                                <div className="text-xs text-slate-500">{p.batch}</div>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleAttendance(p.id)}
                                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                                  p.marked
                                    ? 'bg-emerald-50 text-semantic-emerald'
                                    : 'bg-amber-50 text-semantic-amber'
                                }`}
                              >
                                {p.marked ? `Marked (${p.count})` : 'Take Roll Call'}
                              </button>
                            </div>
                          ))}
                        </div>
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
                    >
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                            Student Learning &amp; Exam Hub
                          </h2>
                          <p className="text-xs text-slate-500 sm:text-[13px]">
                            Ananya Deshmukh &bull; Reg. 24CSE041 &bull; Semester IV
                          </p>
                        </div>
                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-semantic-emerald">
                          Hall Ticket Issued &bull; QR Verified
                        </span>
                      </div>

                      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-xs font-medium text-slate-500">Semester CGPA</div>
                          <div className="tabular-nums mt-1 text-xl font-bold text-brand-900">8.92</div>
                          <div className="mt-1 text-[11px] font-semibold text-semantic-emerald">Top 5% of Batch</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-xs font-medium text-slate-500">Overall Attendance</div>
                          <div className="tabular-nums mt-1 text-xl font-bold text-slate-900">91.4%</div>
                          <div className="mt-1 text-[11px] font-semibold text-semantic-emerald">Eligible for Exams</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-xs font-medium text-slate-500">CBCS Credits</div>
                          <div className="tabular-nums mt-1 text-xl font-bold text-slate-900">22 / 22</div>
                          <div className="mt-1 text-[11px] font-semibold text-slate-500">All subjects registered</div>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                          <div className="text-xs font-medium text-slate-500">Next Exam</div>
                          <div className="tabular-nums mt-1 text-xl font-bold text-slate-900">14 May</div>
                          <div className="mt-1 text-[11px] font-semibold text-brand-700">CS401 &bull; Hall A</div>
                        </div>
                      </div>

                      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Subject Attendance Breakdown
                        </div>
                        <div>
                          <div className="mb-1 flex justify-between text-xs font-semibold">
                            <span className="text-slate-800">CS401 &bull; Data Structures</span>
                            <span className="tabular-nums text-semantic-emerald">95%</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100">
                            <div className="h-full w-[95%] rounded-full bg-semantic-emerald" />
                          </div>
                        </div>
                        <div>
                          <div className="mb-1 flex justify-between text-xs font-semibold">
                            <span className="text-slate-800">CS403 &bull; Operating Systems</span>
                            <span className="tabular-nums text-brand-600">88%</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100">
                            <div className="h-full w-[88%] rounded-full bg-brand-600" />
                          </div>
                        </div>
                        <div>
                          <div className="mb-1 flex justify-between text-xs font-semibold">
                            <span className="text-slate-800">MA402 &bull; Discrete Mathematics</span>
                            <span className="tabular-nums text-semantic-crimson">72% (Shortage Alert)</span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100">
                            <div className="h-full w-[72%] rounded-full bg-semantic-crimson" />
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
                    >
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                            Parent Multi-Child Portal
                          </h2>
                          <p className="text-xs text-slate-500 sm:text-[13px]">
                            Rajesh &amp; Kavita Nair &bull; 2 Linked Wards
                          </p>
                        </div>
                        <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-0.5">
                          <button
                            type="button"
                            onClick={() => setActiveChild('diya')}
                            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold ${
                              activeChild === 'diya' ? 'bg-brand-900 text-white' : 'text-slate-600'
                            }`}
                          >
                            Diya (Grade 9)
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveChild('arjun')}
                            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold ${
                              activeChild === 'arjun' ? 'bg-brand-900 text-white' : 'text-slate-600'
                            }`}
                          >
                            Arjun (B.Com)
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                          <div className="text-xs font-semibold text-slate-500">Instant UPI / Razorpay Fee Card</div>
                          <div className="mt-2 flex items-baseline justify-between">
                            <div className="tabular-nums text-2xl font-bold text-slate-900">
                              {activeChild === 'diya' ? '₹14,500' : '₹21,800'}
                            </div>
                            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-semantic-amber">
                              Due 15 Apr
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-500">
                            {activeChild === 'diya'
                              ? 'Term 3 Tuition + Bus Route 07'
                              : 'Semester IV Tuition & Lab Fee'}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenDemo('Professional')}
                            className="mt-3 w-full cursor-pointer rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-700-cta"
                          >
                            Pay Instantly via UPI / Card
                          </button>
                        </div>

                        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4">
                          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Attendance &amp; Notice Alerts
                          </div>
                          <div className="rounded-lg bg-emerald-50 p-2.5 text-xs text-emerald-900">
                            <strong>{activeChild === 'diya' ? 'Diya Nair' : 'Arjun Nair'}</strong> punched in at{' '}
                            <span className="tabular-nums font-semibold">
                              {activeChild === 'diya' ? '08:12 AM' : '09:04 AM'}
                            </span>{' '}
                            via RFID Gate.
                          </div>
                          <div className="rounded-lg bg-brand-50 p-2.5 text-xs text-brand-900">
                            <strong>Circular:</strong>{' '}
                            {activeChild === 'diya'
                              ? 'PTM scheduled for Saturday 10:00 AM.'
                              : 'Semester IV Practical timetable published.'}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
