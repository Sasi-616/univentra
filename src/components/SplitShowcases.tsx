import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export function SplitShowcases() {
  return (
    <div id="modules">
      {/* Row 1: Text Left, Coded UI Card Right (bg-white) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
            >
              <span className="mb-3 inline-block rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                Admissions &amp; Academics
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Admissions, SIS &amp; Academic Timetable
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Capture online enquiries, verify documents, publish merit lists, and schedule conflict-free timetables without re-entering a single learner record.
              </p>

              <ul className="mt-7 space-y-3.5">
                {[
                  'Custom online admission forms with Razorpay application fee collection',
                  'Student 360° SIS with APAAR / ABC ID fields, sibling links & document vault',
                  'Automated teacher-room-slot timetable builder with instant conflict detection',
                  'One-click academic year promotion & section allocation',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700 sm:text-[15px]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#EEF2FF] text-[#2563EB]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Coded Student 360° & Timetable Conflict-Checker Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3.5">
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">Student 360° &amp; Timetable Checker</div>
                  <div className="text-xs text-slate-500">AY 2026–27 &bull; Automated Slot Verification</div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-[#059669]">
                  0 Conflicts
                </span>
              </div>

              <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-slate-900">Aarav Sharma &bull; #26CSE014</div>
                    <div className="text-xs text-slate-500">APAAR ID: 4920-8812-3310 &bull; Merit Rank #14</div>
                  </div>
                  <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E3A8A]">
                    Enrolled
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <div>
                    <strong className="block text-slate-900">09:15 AM &bull; CS401 Data Structures</strong>
                    <span className="text-slate-500">Dr. Meera Iyer &bull; LH-302</span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-[#059669]">Verified</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <div>
                    <strong className="block text-slate-900">11:30 AM &bull; Physics Practical Lab</strong>
                    <span className="text-slate-500">Prof. K. Verma &bull; Lab-B2</span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-[#059669]">Room Free</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Row 2: Coded UI Card Left, Text Right (bg-[#F8FAFC]) */}
      <section className="border-y border-slate-200/70 bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Coded Marks & Hall Ticket Generator UI Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="order-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:order-1"
            >
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3.5">
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">Hall Ticket &amp; CGPA Gradebook</div>
                  <div className="text-xs text-slate-500">CBSE Term 2 &amp; University CBCS Engine</div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-[#059669]">
                  2,610 Issued
                </span>
              </div>

              <div className="mb-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                  <div className="text-[11px] text-slate-500">Biometric Sync</div>
                  <div className="tabular-nums text-lg font-bold text-[#059669]">94.6%</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                  <div className="text-[11px] text-slate-500">Marks Locked</div>
                  <div className="tabular-nums text-lg font-bold text-[#0F172A]">98.4%</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                  <div className="text-[11px] text-slate-500">Pass Rate</div>
                  <div className="tabular-nums text-lg font-bold text-[#1E3A8A]">96.8%</div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3">
                  <div>
                    <strong className="block text-slate-900">QR Admit Card #HT-2026-884</strong>
                    <span className="text-slate-500">Attendance 92% &bull; Fee Cleared</span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-[#059669]">Eligible</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3">
                  <div>
                    <strong className="block text-slate-900">SGPA / CGPA Moderation</strong>
                    <span className="text-slate-500">Internal 30 + External 70 computed</span>
                  </div>
                  <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-semibold text-[#1E3A8A]">Published</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="order-1 lg:order-2"
            >
              <span className="mb-3 inline-block rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                Attendance &amp; Examinations
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Biometric/QR Attendance &amp; Automated CGPA Exams
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Sync eSSL and Hikvision biometric punches in real time, send instant WhatsApp absence alerts, and publish error-free hall tickets and CGPA transcripts.
              </p>

              <ul className="mt-7 space-y-3.5">
                {[
                  'Biometric, RFID & 10-second faculty mobile roll call with instant parent alerts',
                  'Attendance & fee-gated QR hall tickets and automated exam seating plans',
                  'Configurable CBSE scholastic/co-scholastic cards & University CBCS CGPA',
                  'HOD marks moderation, grace marks & online revaluation workflows',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700 sm:text-[15px]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#EEF2FF] text-[#2563EB]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Row 3: Text Left, Coded UI Card Right (bg-white) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
            >
              <span className="mb-3 inline-block rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                Finance &amp; Staff HR
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Zero-Leakage Fee Collection, GST Receipts &amp; Staff HR
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Eliminate cash counter discrepancies and manual Tally entries. Collect tuition, hostel, and transport fees via UPI while automating staff payroll.
              </p>

              <ul className="mt-7 space-y-3.5">
                {[
                  'Term & installment fee ledgers with scholarships, sibling discounts & late fines',
                  'Razorpay & Cashfree UPI AutoPay with instant GST-compliant PDF receipts',
                  'Attendance-linked staff payroll with PF, ESI, PT & TDS computation',
                  'One-click Tally-ready daybook & bank reconciliation exports',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700 sm:text-[15px]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#EEF2FF] text-[#2563EB]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Coded Fee Ledger & Razorpay/UPI Reconciliation Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3.5">
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">Fee Ledger &amp; UPI Reconciliation</div>
                  <div className="text-xs text-slate-500">Razorpay + Cashfree Auto-Webhook Sync</div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-[#059669]">
                  Tally Ready
                </span>
              </div>

              <div className="mb-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="text-[11px] text-slate-500">UPI Settled</div>
                  <div className="tabular-nums text-lg font-bold text-[#059669]">₹14.8L</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="text-[11px] text-slate-500">Concessions</div>
                  <div className="tabular-nums text-lg font-bold text-[#0F172A]">₹1.9L</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="text-[11px] text-slate-500">Staff Paid</div>
                  <div className="tabular-nums text-lg font-bold text-[#1E3A8A]">186/186</div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <div>
                    <strong className="block text-slate-900">Receipt #GST-9821 &bull; Term 2</strong>
                    <span className="text-slate-500">UPI Ref: 612904812 &bull; Instant PDF</span>
                  </div>
                  <span className="tabular-nums font-bold text-[#059669]">+₹22,000</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <div>
                    <strong className="block text-slate-900">Overdue Fee Reminders</strong>
                    <span className="text-slate-500">42 parents notified on WhatsApp</span>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-semibold text-[#D97706]">Queued</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
