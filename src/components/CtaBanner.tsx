import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  onOpenDemo: (plan?: string) => void;
}

export function CtaBanner({ onOpenDemo }: CtaBannerProps) {
  return (
    <section className="bg-white px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 rounded-3xl bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] p-10 text-white shadow-xl lg:p-16">
        <div className="max-w-xl">
          <span className="mb-2.5 inline-block text-xs font-bold uppercase tracking-widest text-blue-200">
            Built by Shanix Digital Technologies
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready to Modernize Your Institution?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-blue-100 sm:text-base">
            See how UNIVENTRA unifies admissions, fees, exams, and parent communication for your campus in a live 20-minute walkthrough.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() => onOpenDemo()}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1E3A8A] shadow-md transition-colors hover:bg-[#EEF2FF]"
          >
            Book Free Demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link
            to="/pricing"
            className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            Explore Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
