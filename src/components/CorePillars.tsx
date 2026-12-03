import { ArrowRight } from 'lucide-react';

interface CorePillarsProps {
  onOpenDemo?: (plan?: string) => void;
}

export function CorePillars({ onOpenDemo }: CorePillarsProps) {
  return (
    <section id="about" className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 lg:pt-[3.75rem] lg:pb-[5.625rem] xl:px-20">
      {/* Top 2-Column Split Heading (Exact MAC #about geometry) */}
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem]">
        <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
          Provide the best campus operations with out of the box precision
        </h2>
        <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
          Every academic, financial, and administrative workflow shares one source of truth—from online admissions and biometric attendance to Razorpay fee reconciliation and QR-verified Transfer Certificates.
        </p>
      </div>

      {/* Bottom 2-Card Asymmetric Bento (MAC 920+ dark card + HOW WE WORK card) */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
        {/* Left Dark/Indigo Stat Card */}
        <div className="panel-dark flex flex-col justify-between rounded-[2rem] p-8">
          <div>
            <div className="tabular-nums text-6xl font-bold tracking-tight text-white">
              18<span className="text-[#60A5FA]">+</span>
            </div>
            <p className="mt-3 text-sm text-slate-300">
              Integrated ERP modules synced across 22+ granular campus roles
            </p>
          </div>

          <div className="mt-10 flex items-center -space-x-2.5">
            {['AD', 'FC', 'ST', 'PR'].map((initials) => (
              <span
                key={initials}
                className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#0F172A] bg-[#1E3A8A] text-xs font-bold text-white"
              >
                {initials}
              </span>
            ))}
            <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#0F172A] bg-[#2563EB] text-sm font-bold text-white">
              +
            </span>
          </div>
        </div>

        {/* Right Light Deployment Card */}
        <div className="flex flex-col justify-between rounded-[2rem] bg-[#EAEAEA] p-8 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
              3-Step Onboarding
            </span>
            <span className="text-xs font-semibold text-slate-600">Go live in under 48 hours</span>
          </div>

          <div className="my-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-3xl lg:text-4xl">
                HOW WE DEPLOY
              </h3>
              <p className="mt-2 max-w-lg text-sm text-slate-600 sm:text-base">
                01. Configure Academic Rules &rarr; 02. One-Click Excel Migration &rarr; 03. Go Live with WhatsApp &amp; UPI.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenDemo?.()}
              aria-label="Schedule Onboarding Walkthrough"
              className="grid h-16 w-16 shrink-0 cursor-pointer place-items-center rounded-full bg-[#2563EB] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1D4ED8]"
            >
              <ArrowRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
