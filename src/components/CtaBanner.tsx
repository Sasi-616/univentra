import { ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  onOpenDemo: (plan?: string) => void;
}

export function CtaBanner({ onOpenDemo }: CtaBannerProps) {
  return (
    <section className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-gradient-to-br from-brand-900 to-[#172554] p-8 shadow-xl sm:p-12">
          <div className="max-w-xl">
            <span className="mb-2.5 inline-block text-xs font-bold uppercase tracking-widest text-blue-300">
              Built by Shanix Digital Technologies
            </span>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
              Ready to Modernize Your Institution?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/85 sm:text-base">
              See how UNIVENTRA unifies admissions, fees, exams, and parent communication for your campus in a live 20-minute walkthrough.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenDemo()}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-md transition-colors hover:bg-brand-50 sm:text-[15px]"
          >
            Schedule a Personalized Walkthrough
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
