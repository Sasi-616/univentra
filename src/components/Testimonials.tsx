import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Before UNIVENTRA, our accounts team spent three weeks every term reconciling cash counter receipts and bank transfers. With Razorpay UPI auto-sync, 94% of fees settle digitally with zero manual entries.',
    author: 'Dr. Rameshwar Rao',
    role: 'Principal, Vignan Public School (CBSE)',
    initials: 'RR',
  },
  {
    quote:
      'Configuring Choice Based Credit System (CBCS) internal-external weightage and publishing SGPA transcripts used to be error-prone. UNIVENTRA automated hall tickets, moderation, and revaluation in one semester.',
    author: 'Prof. Anjali Deshpande',
    role: 'Controller of Examinations, Apex Institute of Technology',
    initials: 'AD',
  },
  {
    quote:
      'Managing four campuses under one trust meant logging into four different legacy tools. Now our trustees switch campuses in one click and review consolidated daily collections on mobile.',
    author: 'Suresh Menon',
    role: 'Managing Trustee, Bharath Educational Group',
    initials: 'SM',
  },
  {
    quote:
      'Linking our eSSL biometric gates directly to parent WhatsApp alerts eliminated morning attendance calls completely. Parents trust the transparency from day one.',
    author: 'Fr. Thomas Kurian',
    role: 'Director, St. Xavier Academy (ICSE)',
    initials: 'TK',
  },
  {
    quote:
      'Data migration from our 12-year-old Excel and Tally setup took less than 48 hours. UNIVENTRA gave our non-teaching staff a calm, audit-ready workflow.',
    author: 'Meenakshi Sundaram',
    role: 'Registrar, Sri Venkateswara Degree College',
    initials: 'MS',
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const current = testimonials[index];

  return (
    <section
      id="testimonials"
      className="mx-auto max-w-(--container-page) px-5 py-16 md:px-10 lg:pt-[6.25rem] lg:pb-24 xl:px-20"
      aria-roledescription="carousel"
      aria-label="What institutional leaders say"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.author}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          <blockquote className="text-2xl font-medium leading-snug tracking-[-0.02em] text-[#0F172A] sm:text-3xl lg:text-[2.25rem]">
            &ldquo; {current.quote}&rdquo;
          </blockquote>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#1E3A8A] text-sm font-bold text-white">
                {current.initials}
              </div>
              <div>
                <div className="text-base font-bold text-[#0F172A]">{current.author}</div>
                <div className="text-sm text-slate-500">{current.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="grid h-12 w-16 cursor-pointer place-items-center rounded-full border border-[#0F172A]/30 bg-transparent text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="tabular-nums text-sm font-semibold text-slate-500">
                <strong className="text-[#0F172A] underline underline-offset-4">0{index + 1}</strong> / 0{testimonials.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="grid h-12 w-16 cursor-pointer place-items-center rounded-full bg-[#0F172A] text-white transition-colors hover:bg-[#2563EB]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
