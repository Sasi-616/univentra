import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface PricingProps {
  onOpenDemo: (plan?: string) => void;
}

const plans = [
  {
    name: 'Starter',
    dot: 'bg-[#2563EB]',
    annual: '16',
    quarterly: '20',
    desc: 'For growing schools & institutes: Core SIS, daily attendance, fee ledgers, and parent web alerts.',
    primaryBtn: true,
  },
  {
    name: 'Professional',
    dot: 'bg-[#F97316]',
    annual: '28',
    quarterly: '35',
    desc: 'Most Popular for K-12 & colleges: Admissions, CBSE/CBCS exams, Razorpay UPI, LMS, HR & payroll.',
    primaryBtn: false,
  },
  {
    name: 'Enterprise',
    dot: 'bg-[#7C3AED]',
    annual: '42',
    quarterly: '52',
    desc: 'For universities & multi-campus trusts: Master switcher, biometric/GPS APIs, custom domain & SLA.',
    primaryBtn: false,
  },
];

export function Pricing({ onOpenDemo }: PricingProps) {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="services" className="mx-auto max-w-(--container-page) px-5 pt-16 pb-16 md:px-10 lg:pt-[4.25rem] lg:pb-[7.5rem] xl:px-20">
      {/* MAC Split Section Header */}
      <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem] lg:gap-6">
        <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
          Transparent SaaS Plans That Scale Across Every Campus
        </h2>
        <div className="flex flex-col items-start justify-between gap-5">
          <p className="text-base leading-relaxed text-[#475569]">
            No hidden server fees or surprise upgrade charges. Toggle annual billing to save 20% across every institutional tier.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setIsAnnual(true)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isAnnual ? 'bg-[#0F172A] text-white' : 'text-slate-600'
                }`}
              >
                Annual (-20%)
              </button>
              <button
                type="button"
                onClick={() => setIsAnnual(false)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  !isAnnual ? 'bg-[#0F172A] text-white' : 'text-slate-600'
                }`}
              >
                Quarterly
              </button>
            </div>
            <Link
              to="/pricing"
              className="rounded-full border border-[#0F172A] px-5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white"
            >
              See more
            </Link>
          </div>
        </div>
      </div>

      {/* 3-Column MAC Service/Pricing Cards (1st Card Solid Dark Pill Arrow, 2nd & 3rd Outlined Pill Arrow) */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className="flex flex-col justify-between rounded-[1.5rem] bg-white p-8 transition-shadow hover:shadow-lg"
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <span className={`h-3 w-3 rounded-full ${plan.dot}`} aria-hidden="true" />
                <span className="tabular-nums text-xs font-medium text-slate-500">
                  {isAnnual ? 'Annual' : 'Quarterly'}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#0F172A]">{plan.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-lg font-bold text-[#0F172A]">₹</span>
                <span className="tabular-nums text-4xl font-bold text-[#0F172A]">
                  {isAnnual ? plan.annual : plan.quarterly}
                </span>
                <span className="text-xs text-slate-500">/ student / mo</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#475569]">{plan.desc}</p>
            </div>

            <div className="mt-8 flex items-center justify-end">
              <button
                type="button"
                onClick={() => onOpenDemo(plan.name)}
                aria-label={`Select ${plan.name} plan`}
                className={`grid h-12 w-16 cursor-pointer place-items-center rounded-full border transition-colors ${
                  plan.primaryBtn
                    ? 'border-[#0F172A] bg-[#0F172A] text-white hover:bg-[#2563EB] hover:border-[#2563EB]'
                    : 'border-[#0F172A]/40 bg-transparent text-[#0F172A] hover:bg-[#0F172A] hover:text-white'
                }`}
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
