import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Configure Campus & Academic Rules',
    desc: 'Set up classes, sections or CBCS semesters, grading scales, fee heads, and role permissions in minutes with guided templates.',
  },
  {
    num: '02',
    title: 'One-Click Bulk Data Migration',
    desc: 'Import existing students, staff records, and opening fee balances seamlessly via validated Excel/CSV templates—with zero data loss.',
  },
  {
    num: '03',
    title: 'Go Live Across Web & Mobile',
    desc: 'Launch branded Admin, Faculty, Student & Parent portals with WhatsApp alerts and online fee collection active from Day 1.',
  },
];

export function OnboardingSteps() {
  return (
    <section id="onboarding" className="border-y border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Fast Deployment
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Go Live in Days, Not Months
          </h2>
          <p className="mt-3.5 text-base text-slate-600 sm:text-lg">
            Our dedicated implementation engineers handle configuration, data migration, and staff training so your academic calendar never pauses.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((s, idx) => (
            <motion.article
              key={s.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs"
            >
              <div className="tabular-nums mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-900 text-sm font-bold text-white">
                {s.num}
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{s.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
