import { motion } from 'framer-motion';

const portals = [
  {
    badge: 'Executive Command',
    title: 'Institution Admin / Principal',
    desc: 'Real-time campus KPIs, daily attendance & collection summaries, staff leave approvals, TC authorizations, and board-ready compliance reports at a glance.',
    tags: ['Live Analytics', 'Approval Queue', 'Audit Logs'],
    wide: true,
    highlight: false,
  },
  {
    badge: 'Academic Delivery',
    title: 'Faculty & HODs',
    desc: '10-second mobile attendance, lesson plan tracking, assignment grading, internal marks entry, and department timetable oversight.',
    tags: ['Roll Call', 'Marks Entry'],
    wide: false,
    highlight: false,
  },
  {
    badge: 'Learner Hub',
    title: 'Students',
    desc: 'Access daily timetables, study materials, assignment submissions, attendance percentages, hall tickets, and verified digital transcripts.',
    tags: ['LMS & Notes', 'Results'],
    wide: false,
    highlight: false,
  },
  {
    badge: 'Family Connect',
    title: 'Parents (Multi-Child Support)',
    desc: 'Switch between siblings under one login. Receive instant WhatsApp absence alerts, pay fees via UPI in 2 taps, and track school buses live.',
    tags: ['One-Login Siblings', 'UPI Pay'],
    wide: false,
    highlight: false,
  },
  {
    badge: 'Financial Control',
    title: 'Accountant',
    desc: 'Manage fee heads, issue concessions, reconcile Razorpay/Cashfree settlements, track defaulters, and export GST-compliant ledgers.',
    tags: ['Fee Ledgers', 'Defaulter Alerts'],
    wide: false,
    highlight: false,
  },
  {
    badge: 'Trust & Group Governance',
    title: 'Super Admin (Multi-Campus Trust)',
    desc: 'Manage multiple schools, junior colleges, and university campuses from one master console. Compare campus-wide fee collections, admissions velocity, and academic outcomes in real time.',
    tags: ['Campus Switcher', 'Consolidated Finance', 'Tenant Isolation'],
    wide: true,
    highlight: true,
  },
];

export function PortalsBento() {
  return (
    <section id="portals" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Role-Based Portals
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            One Platform, Six Tailored Experiences
          </h2>
          <p className="mt-3.5 text-base text-slate-600 sm:text-lg">
            Every stakeholder logs into a focused workspace with only the tools, approvals, and insights relevant to their role.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {portals.map((p, idx) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`flex flex-col rounded-2xl border p-6 transition-all duration-200 ${
                p.wide ? 'lg:col-span-2' : ''
              } ${
                p.highlight
                  ? 'border-transparent bg-gradient-to-br from-brand-900 to-[#172554] text-white/85 shadow-lg'
                  : 'border-slate-200 bg-white shadow-xs hover:border-brand-600/35 hover:shadow-md'
              }`}
            >
              <span
                className={`mb-3.5 self-start rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  p.highlight ? 'bg-white/15 text-white' : 'bg-brand-50 text-brand-700'
                }`}
              >
                {p.badge}
              </span>
              <h3 className={`mb-2 text-lg font-bold ${p.highlight ? 'text-white' : 'text-slate-900'}`}>
                {p.title}
              </h3>
              <p className={`mb-5 text-sm leading-relaxed ${p.highlight ? 'text-white/85' : 'text-slate-600'}`}>
                {p.desc}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                      p.highlight
                        ? 'border-white/20 bg-white/10 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
