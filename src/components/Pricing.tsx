import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface PricingProps {
  onOpenDemo: (plan?: string) => void;
}

const plans = [
  {
    name: 'Starter',
    tagline: 'For Growing Schools & Coaching Institutes',
    annual: '16',
    quarterly: '20',
    annualNote: 'Billed annually • Min. 250 students',
    quarterlyNote: 'Billed quarterly • Min. 250 students',
    popular: false,
    features: [
      'Student Information System (SIS)',
      'Daily & Period Attendance',
      'Fee Ledgers & Receipt Generation',
      'Parent & Student Web Portals',
      'SMS & Email Notifications',
    ],
    cta: 'Get Started with Starter',
  },
  {
    name: 'Professional',
    tagline: 'For Full-Scale K-12 Schools & Degree Colleges',
    annual: '28',
    quarterly: '35',
    annualNote: 'Billed annually • Best value for 500+ students',
    quarterlyNote: 'Billed quarterly • Best value for 500+ students',
    popular: true,
    features: [
      'Everything in Starter, plus:',
      'Online Admissions & Merit Lists',
      'Exams, Hall Tickets & CBSE / CGPA Cards',
      'Razorpay / Cashfree UPI Fee Sync',
      'LMS, Assignments & QR Certificates',
      'Staff HR, Leave & Payroll Engine',
    ],
    cta: 'Book Professional Demo',
  },
  {
    name: 'Enterprise',
    tagline: 'For Universities & Multi-Campus Trusts',
    annual: '42',
    quarterly: '52',
    annualNote: 'Custom volume tiers for 3,000+ students',
    quarterlyNote: 'Custom volume tiers for 3,000+ students',
    popular: false,
    features: [
      'Everything in Professional, plus:',
      'Multi-Campus Super Admin Switcher',
      'Biometric, RFID & Live GPS Bus APIs',
      'Custom White-Label Domain & Branding',
      'WhatsApp Business API Automation',
      'Dedicated Account Manager & SLA',
    ],
    cta: 'Request Custom Quote',
  },
];

export function Pricing({ onOpenDemo }: PricingProps) {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Transparent SaaS Pricing
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Predictable Per-Student Pricing Built for Scale
          </h2>
          <p className="mt-3.5 text-base text-slate-600 sm:text-lg">
            No hidden server fees or surprise upgrade charges. Start with core operations and scale across campuses effortlessly.
          </p>

          <div
            className="mt-7 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-2"
            role="group"
            aria-label="Billing Cycle"
          >
            <span className={`text-xs font-semibold sm:text-sm ${!isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
              Quarterly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={isAnnual}
              aria-label="Toggle Annual Billing"
              onClick={() => setIsAnnual((prev) => !prev)}
              className={`relative h-6 w-12 cursor-pointer rounded-full p-0.5 transition-colors ${
                isAnnual ? 'bg-brand-900' : 'bg-slate-400'
              }`}
            >
              <span
                className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-xs font-semibold sm:text-sm ${isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
              Annual Billing
              <span className="ml-1.5 inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-semantic-emerald">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`relative flex flex-col rounded-2xl bg-white p-7 sm:p-8 ${
                plan.popular ? 'border-2 border-brand-900 shadow-lg' : 'border border-slate-200 shadow-xs'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-900 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{plan.tagline}</p>
              </div>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-xl font-bold text-slate-900">₹</span>
                <span className="tabular-nums text-4xl font-bold text-slate-900">
                  {isAnnual ? plan.annual : plan.quarterly}
                </span>
                <span className="text-sm text-slate-500">/ student / month</span>
              </div>

              <p className="mt-1.5 border-b border-slate-200 pb-5 text-xs text-slate-500">
                {isAnnual ? plan.annualNote : plan.quarterlyNote}
              </p>

              <ul className="my-6 flex-1 space-y-3">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-semantic-emerald" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onOpenDemo(plan.name)}
                className={`w-full cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  plan.popular
                    ? 'bg-brand-600 text-white shadow-sm hover:bg-brand-700-cta hover:shadow-md'
                    : 'border border-slate-200 bg-white text-brand-900 hover:border-brand-700 hover:bg-brand-50'
                }`}
              >
                {plan.cta}
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
