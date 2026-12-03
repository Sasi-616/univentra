import { motion } from 'framer-motion';

const portals = [
  {
    badge: 'Executive Command',
    title: 'Institution Admin',
    desc: 'Real-time campus KPIs, daily attendance & collection summaries, staff leave approvals, TC authorizations, and board-ready compliance reports.',
    tags: ['Live Analytics', 'Approval Queue', 'Audit Logs'],
    wide: true,
  },
  {
    badge: 'Academic Delivery',
    title: 'Faculty & HOD',
    desc: '10-second mobile attendance, lesson plan tracking, assignment grading, internal marks entry, and department timetable oversight.',
    tags: ['Roll Call', 'Marks Entry'],
    wide: false,
  },
  {
    badge: 'Family Connect',
    title: 'Parent Portal',
    desc: 'Switch between siblings under one login. Receive instant WhatsApp absence alerts, pay fees via UPI in 2 taps, and track school buses live.',
    tags: ['Multi-Child', 'UPI Pay'],
    wide: false,
  },
  {
    badge: 'Learner Hub',
    title: 'Student Portal',
    desc: 'Access daily timetables, study materials, assignment submissions, attendance percentages, hall tickets, and verified digital transcripts.',
    tags: ['LMS & Notes', 'CGPA'],
    wide: false,
  },
  {
    badge: 'Financial Control',
    title: 'Accountant',
    desc: 'Manage fee heads, issue concessions, reconcile Razorpay/Cashfree settlements, track defaulters, and export GST-compliant ledgers.',
    tags: ['Fee Ledgers', 'Tally Sync'],
    wide: false,
  },
  {
    badge: 'Trust Governance',
    title: 'Super Admin',
    desc: 'Manage multiple schools, junior colleges, and university campuses from one master console with strict PostgreSQL RLS tenant isolation.',
    tags: ['Campus Switcher', 'Consolidated Finance', 'RLS Isolation'],
    wide: true,
  },
];

export function PortalsBento() {
  return (
    <section id="portals" className="px-4 sm:px-6 lg:px-8">
      <div className="mx-auto my-12 max-w-7xl rounded-3xl bg-[#0F172A] p-8 text-white sm:p-10 lg:p-16">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
            Role-Based Portals
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            One Platform, Six Tailored Experiences
          </h2>
          <p className="mt-3.5 text-base text-slate-300 sm:text-lg">
            Every stakeholder logs into a focused workspace with only the tools, approvals, and insights relevant to their role.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {portals.map((p, idx) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10 ${
                p.wide ? 'lg:col-span-2' : ''
              }`}
            >
              <span className="mb-3.5 self-start rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200">
                {p.badge}
              </span>
              <h3 className="mb-2 text-lg font-bold text-white">{p.title}</h3>
              <p className="mb-5 text-sm leading-relaxed text-slate-300">{p.desc}</p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-semibold text-slate-200"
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
