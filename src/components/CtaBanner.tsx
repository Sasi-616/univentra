import { ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  onOpenDemo: (plan?: string) => void;
}

export function CtaBanner({ onOpenDemo }: CtaBannerProps) {
  return (
    <section id="contact" className="px-2 pt-2 sm:px-4 sm:pt-4">
      <div className="panel-dark mx-auto flex max-w-(--container-panel) flex-wrap items-center justify-between gap-8 rounded-[2rem] px-6 py-14 md:px-14 xl:px-20 xl:py-16">
        <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[3rem]">
          Ready to modernize your campus ?
        </h2>

        <button
          type="button"
          onClick={() => onOpenDemo()}
          className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#EEF2FF] sm:text-base"
        >
          Get Started
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
