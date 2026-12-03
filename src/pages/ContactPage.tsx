import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [institutionType, setInstitutionType] = useState('');
  const [studentStrength, setStudentStrength] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [bookingId, setBookingId] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2 || institutionName.trim().length < 3 || !institutionType || !studentStrength) {
      setErrorMsg('Please complete all required fields.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phoneNumber.trim())) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/demo-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          institutionName: institutionName.trim(),
          institutionType,
          studentStrength,
          contactName: fullName.trim(),
          contactRole: message.trim() || 'Get Started Enquiry',
          phoneNumber: phoneNumber.trim(),
          officialEmail: email.trim(),
          selectedPlan: 'Get Started Page',
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Submission failed.');
      setBookingId(json.bookingId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-(--container-page) px-5 py-12 md:px-10 lg:py-20 xl:px-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-14">
        {/* Left Column — Exact Reference Layout */}
        <div>
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            CONTACT US
          </span>
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0F172A] leading-[1.08] sm:text-5xl lg:text-[3.5rem]">
            Let&apos;s Modernize Your Campus Together.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#475569]">
            Fill out the enquiry form and our team at Shanix Digital Technologies will respond within 24 hours with a personalized UNIVENTRA plan.
          </p>

          <div className="mt-9 space-y-4">
            <div className="rounded-2xl bg-white px-6 py-5 shadow-2xs">
              <div className="text-xs font-medium text-slate-500">Email</div>
              <a
                href="mailto:office@shanixdigitaltechnologies.in"
                className="mt-1 block text-base font-bold text-[#0F172A] hover:text-[#2563EB]"
              >
                office@shanixdigitaltechnologies.in
              </a>
            </div>

            <div className="rounded-2xl bg-white px-6 py-5 shadow-2xs">
              <div className="text-xs font-medium text-slate-500">Phone</div>
              <a
                href="tel:+919346817013"
                className="tabular-nums mt-1 block text-base font-bold text-[#0F172A] hover:text-[#2563EB]"
              >
                +91 93468 17013
              </a>
            </div>

            <div className="rounded-2xl bg-white px-6 py-5 shadow-2xs">
              <div className="text-xs font-medium text-slate-500">Location</div>
              <div className="mt-1 text-base font-bold text-[#0F172A]">
                Andhra Pradesh, India
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — White Rounded-[2rem] Enquiry Card */}
        <div className="rounded-[2rem] bg-white p-7 shadow-2xs sm:p-10">
          {bookingId ? (
            <div className="py-12 text-center">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-[#059669]">
                <Check className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mb-2 text-2xl font-bold text-[#0F172A]">Enquiry Received</h2>
              <p className="text-sm text-slate-600">
                Reference ID <strong className="tabular-nums text-[#1E3A8A]">{bookingId}</strong> has been logged. Our team will reach out within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
                Send Us an Enquiry
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-[#F4F4F4] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Phone Number *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    maxLength={10}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="9346817013"
                    className="w-full rounded-xl bg-[#F4F4F4] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@institution.edu.in"
                    className="w-full rounded-xl bg-[#F4F4F4] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="c-inst" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Institution Name *
                  </label>
                  <input
                    id="c-inst"
                    type="text"
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    placeholder="Your school / college"
                    className="w-full rounded-xl bg-[#F4F4F4] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="c-type" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Institution Type *
                  </label>
                  <select
                    id="c-type"
                    value={institutionType}
                    onChange={(e) => setInstitutionType(e.target.value)}
                    className="w-full rounded-xl bg-[#F4F4F4] px-4 py-3 text-sm text-[#0F172A] focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                  >
                    <option value="">— Select Institution —</option>
                    <option value="School">School (CBSE / ICSE / State)</option>
                    <option value="College">Degree / Engineering College</option>
                    <option value="University">Autonomous University</option>
                    <option value="Group">Multi-Campus Trust / Group</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-strength" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Student Strength *
                  </label>
                  <select
                    id="c-strength"
                    value={studentStrength}
                    onChange={(e) => setStudentStrength(e.target.value)}
                    className="w-full rounded-xl bg-[#F4F4F4] px-4 py-3 text-sm text-[#0F172A] focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                  >
                    <option value="">— Select strength —</option>
                    <option value="Up to 500">Up to 500 students</option>
                    <option value="500 – 1,500">500 – 1,500 students</option>
                    <option value="1,500 – 5,000">1,500 – 5,000 students</option>
                    <option value="5,000+">5,000+ students</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="c-msg" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Tell Us About Your Campus Requirements *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your modules, timeline, and campus count..."
                    className="w-full rounded-xl bg-[#F4F4F4] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-[#DC2626]">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#0F172A] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] disabled:opacity-65"
              >
                <span className="flex items-center gap-2">
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {submitting ? 'Sending Enquiry...' : 'Send Enquiry to UNIVENTRA Team'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
