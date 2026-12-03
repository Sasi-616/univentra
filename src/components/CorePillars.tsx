import { motion } from 'framer-motion';
import { GraduationCap, IndianRupee, ShieldCheck } from 'lucide-react';

const pillars = [
  {
    icon: GraduationCap,
    title: 'Unified Academic & Admin Core',
    description:
      'From online admission forms and merit lists to automated CGPA report cards and QR-verified Transfer Certificates—managed in one connected ledger.',
  },
  {
    icon: IndianRupee,
    title: 'Zero-Leakage Fee & Finance Engine',
    description:
      'Automated fee structures, UPI/Razorpay/Cashfree collection, instant GST receipts, late-fee rules, and scholarship or concession tracking.',
  },
  {
    icon: ShieldCheck,
    title: 'Multi-Tenant Security & Role Control',
    description:
      'Isolated institutional data per tenant, granular permissions across 22+ academic and non-teaching roles, and immutable audit logs.',
  },
];

export function CorePillars() {
  return (
    <section id="features" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Why UNIVENTRA
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Built for Operational Precision, Not Patchwork Add-Ons
          </h2>
          <p className="mt-3.5 text-base text-slate-600 sm:text-lg">
            Every academic, financial, and administrative workflow shares one source of truth—eliminating manual reconciliation across departments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, description }, idx) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-600/30 hover:shadow-md"
            >
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-900">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mb-2.5 text-lg font-bold text-slate-900">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
