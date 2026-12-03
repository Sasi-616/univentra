import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, IndianRupee, ShieldCheck, ArrowRight } from 'lucide-react';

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
    <section id="features" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
            Why UNIVENTRA
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Built for Operational Precision, Not Patchwork Add-Ons
          </h2>
          <p className="mt-3.5 text-base text-[#475569] sm:text-lg">
            Every academic, financial, and administrative workflow shares one source of truth across departments.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, description }, idx) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:border-[#2563EB]/40 hover:shadow-lg"
            >
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-[#EEF2FF] text-[#1E3A8A]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-[#0F172A]">{title}</h3>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                {description}
              </p>
              <Link
                to="/features"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
