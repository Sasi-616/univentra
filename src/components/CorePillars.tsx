import { Play } from 'lucide-react';

interface CorePillarsProps {
  onOpenDemo?: (plan?: string) => void;
}

export function CorePillars({ onOpenDemo }: CorePillarsProps) {
  return (
    <section
      id="about"
      className="mx-auto max-w-(--container-page) px-5 pt-10 pb-16 md:px-10 lg:pt-[3.75rem] lg:pb-[5.625rem] xl:px-20"
    >
      {/* Top 2-Column Split Heading */}
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem]">
        <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
          Provide the best campus operations with out of the box ideas
        </h2>
        <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
          Every academic, financial, and administrative workflow shares one source of truth—from online admissions and biometric attendance to Razorpay fee reconciliation and QR-verified Transfer Certificates.
        </p>
      </div>

      {/* Bottom 2-Card Asymmetric Bento (MAC 920+ dark card + HOW WE WORK with protruding circular button) */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]">
        {/* Left Dark Stat Card */}
        <div className="panel-dark flex flex-col justify-between rounded-[2rem] p-8">
          <div>
            <div className="tabular-nums text-6xl font-bold tracking-tight text-white">
              18<span className="text-[#60A5FA]">+</span>
            </div>
            <p className="mt-3 text-sm text-slate-300">
              Integrated ERP modules synced cleanly
            </p>
          </div>

          <div className="mt-10 flex items-center -space-x-2.5">
            {['AD', 'FC', 'ST', 'PR'].map((initials) => (
              <span
                key={initials}
                className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#0F172A] bg-[#1E3A8A] text-xs font-bold text-white"
              >
                {initials}
              </span>
            ))}
            <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#0F172A] bg-[#2563EB] text-base font-bold text-white">
              +
            </span>
          </div>
        </div>

        {/* Right Showcase Card with Protruding Bottom-Right Circular Play Button */}
        <div className="relative">
          <div className="flex h-full min-h-[250px] flex-col items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1E3A8A] p-8 text-center text-white sm:p-12">
            <h3 className="text-2xl font-bold tracking-[0.28em] text-white sm:text-3xl lg:text-4xl">
              HOW WE DEPLOY
            </h3>
            <p className="mt-3 max-w-md text-xs text-slate-300 sm:text-sm">
              01. Configure Rules &bull; 02. One-Click Excel Migration &bull; 03. Go Live in 48 Hours
            </p>
          </div>

          {/* Protruding Circular Button (Aligned flush with corner) */}
          <button
            type="button"
            onClick={() => onOpenDemo?.()}
            aria-label="Watch walkthrough or book demo"
            className="absolute -right-2 -bottom-2 grid h-20 w-20 cursor-pointer place-items-center rounded-full bg-[#2563EB] text-white shadow-xl ring-[10px] ring-[#F4F4F4] transition-transform hover:scale-105 hover:bg-[#1D4ED8]"
          >
            <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
