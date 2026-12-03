import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Before UNIVENTRA, our accounts team spent three weeks every term reconciling cash counter receipts and bank transfers. With Razorpay UPI auto-sync, 94% of fees settle digitally with zero manual entries.',
    author: 'Dr. Rameshwar Rao',
    role: 'Principal, Vignan Public School (CBSE)',
    location: 'Hyderabad • 3,200 Students',
    initials: 'RR',
  },
  {
    quote:
      'Configuring Choice Based Credit System (CBCS) internal-external weightage and publishing SGPA transcripts used to be error-prone. UNIVENTRA automated hall tickets, moderation, and revaluation in one semester.',
    author: 'Prof. Anjali Deshpande',
    role: 'Controller of Examinations, Apex Institute of Technology',
    location: 'Pune • 4,800 Students',
    initials: 'AD',
  },
  {
    quote:
      'Managing four campuses under one trust meant logging into four different legacy tools. Now our trustees switch campuses in one click and review consolidated daily collections on mobile.',
    author: 'Suresh Menon',
    role: 'Managing Trustee, Bharath Educational Group',
    location: 'Bengaluru • 4 Campuses',
    initials: 'SM',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-slate-200/70 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
            Institutional Proof
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Trusted by Academic Leaders Across India
          </h2>
          <p className="mt-3.5 text-base text-[#475569] sm:text-lg">
            See how principals, exam controllers, and trustees run calmer, audit-ready campuses with UNIVENTRA.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.article
              key={t.author}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-xs"
            >
              <div className="mb-4 grid h-9 w-9 place-items-center rounded-lg bg-[#EEF2FF] text-[#1E3A8A]">
                <Quote className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">{t.author}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                  <div className="text-[11px] font-semibold text-[#2563EB]">{t.location}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
