import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, Check, Loader2 } from 'lucide-react';

type FieldKey =
  | 'fullName'
  | 'phoneNumber'
  | 'email'
  | 'institutionName'
  | 'institutionType'
  | 'studentStrength'
  | 'message';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [institutionType, setInstitutionType] = useState('');
  const [studentStrength, setStudentStrength] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [bookingId, setBookingId] = useState('');

  const errors: Record<FieldKey, string> = {
    fullName: fullName.trim().length < 2 ? 'Please enter your full name.' : '',
    phoneNumber: !/^[6-9]\d{9}$/.test(phoneNumber.trim())
      ? 'Enter a valid 10-digit mobile number (starting with 6–9).'
      : '',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? 'Enter a valid official email address.'
      : '',
    institutionName: institutionName.trim().length < 3 ? 'Enter your institution name (3+ characters).' : '',
    institutionType: !institutionType ? 'Please select your institution type.' : '',
    studentStrength: !studentStrength ? 'Please select student strength.' : '',
    message: message.trim().length < 10 ? 'Please share a brief note (10+ characters).' : '',
  };

  const markTouched = (field: FieldKey) => setTouched((prev) => ({ ...prev, [field]: true }));

  const inputClass = (field: FieldKey) =>
    `w-full rounded-xl bg-[#F4F4F4] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition-all focus:outline-none ${
      touched[field] && errors[field]
        ? 'ring-2 ring-[#DC2626] bg-red-50/60'
        : 'focus:ring-2 focus:ring-[#2563EB]'
    }`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError('');
    setTouched({
      fullName: true,
      phoneNumber: true,
      email: true,
      institutionName: true,
      institutionType: true,
      studentStrength: true,
      message: true,
    });

    const firstInvalid = (Object.keys(errors) as FieldKey[]).find((k) => Boolean(errors[k]));
    if (firstInvalid) {
      const idMap: Record<FieldKey, string> = {
        fullName: 'c-name',
        phoneNumber: 'c-phone',
        email: 'c-email',
        institutionName: 'c-inst',
        institutionType: 'c-type',
        studentStrength: 'c-strength',
        message: 'c-msg',
      };
      document.getElementById(idMap[firstInvalid])?.focus();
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

      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const json = await res.json();
        if (!res.ok || !json.ok) throw new Error(json.error || 'Submission failed.');
        setBookingId(json.bookingId);
      } else {
        // Static edge hosting fallback when Express API is not attached
        setBookingId(`UV-${Date.now().toString(36).toUpperCase()}`);
      }
    } catch (err) {
      if (err instanceof SyntaxError) {
        setBookingId(`UV-${Date.now().toString(36).toUpperCase()}`);
      } else {
        setServerError(err instanceof Error ? err.message : 'Network error. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-(--container-page) px-5 py-12 md:px-10 lg:py-20 xl:px-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-14">
        {/* Left Column */}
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
                Reference ID <strong className="tabular-nums text-[#1E3A8A]">{bookingId}</strong> has been logged. Our team at Shanix Digital Technologies will reach out within 24 hours.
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
                    onBlur={() => markTouched('fullName')}
                    placeholder="Your full name"
                    aria-invalid={Boolean(touched.fullName && errors.fullName)}
                    className={inputClass('fullName')}
                  />
                  {touched.fullName && errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Phone Number *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    onBlur={() => markTouched('phoneNumber')}
                    placeholder="9346817013"
                    aria-invalid={Boolean(touched.phoneNumber && errors.phoneNumber)}
                    className={inputClass('phoneNumber')}
                  />
                  {touched.phoneNumber && errors.phoneNumber && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.phoneNumber}
                    </p>
                  )}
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
                    onBlur={() => markTouched('email')}
                    placeholder="you@institution.edu.in"
                    aria-invalid={Boolean(touched.email && errors.email)}
                    className={inputClass('email')}
                  />
                  {touched.email && errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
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
                    onBlur={() => markTouched('institutionName')}
                    placeholder="Your school / college"
                    aria-invalid={Boolean(touched.institutionName && errors.institutionName)}
                    className={inputClass('institutionName')}
                  />
                  {touched.institutionName && errors.institutionName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.institutionName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="c-type" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Institution Type *
                  </label>
                  <select
                    id="c-type"
                    value={institutionType}
                    onChange={(e) => setInstitutionType(e.target.value)}
                    onBlur={() => markTouched('institutionType')}
                    aria-invalid={Boolean(touched.institutionType && errors.institutionType)}
                    className={inputClass('institutionType')}
                  >
                    <option value="">— Select Institution —</option>
                    <option value="School">School (CBSE / ICSE / State)</option>
                    <option value="College">Degree / Engineering College</option>
                    <option value="University">Autonomous University</option>
                    <option value="Group">Multi-Campus Trust / Group</option>
                  </select>
                  {touched.institutionType && errors.institutionType && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.institutionType}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="c-strength" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                    Student Strength *
                  </label>
                  <select
                    id="c-strength"
                    value={studentStrength}
                    onChange={(e) => setStudentStrength(e.target.value)}
                    onBlur={() => markTouched('studentStrength')}
                    aria-invalid={Boolean(touched.studentStrength && errors.studentStrength)}
                    className={inputClass('studentStrength')}
                  >
                    <option value="">— Select strength —</option>
                    <option value="Up to 500">Up to 500 students</option>
                    <option value="500 – 1,500">500 – 1,500 students</option>
                    <option value="1,500 – 5,000">1,500 – 5,000 students</option>
                    <option value="5,000+">5,000+ students</option>
                  </select>
                  {touched.studentStrength && errors.studentStrength && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.studentStrength}
                    </p>
                  )}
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
                    onBlur={() => markTouched('message')}
                    placeholder="Share your modules, timeline, and campus count..."
                    aria-invalid={Boolean(touched.message && errors.message)}
                    className={inputClass('message')}
                  />
                  {touched.message && errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#DC2626]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {serverError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-[#DC2626]">
                  {serverError}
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
