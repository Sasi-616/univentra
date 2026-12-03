import { useState, type FormEvent } from 'react';
import { Check, Loader2, Mail, MapPin, Phone } from 'lucide-react';

export function ContactPage() {
  const [institutionName, setInstitutionName] = useState('');
  const [institutionType, setInstitutionType] = useState('');
  const [studentStrength, setStudentStrength] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactRole, setContactRole] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [bookingId, setBookingId] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (institutionName.trim().length < 3 || !institutionType || !studentStrength || contactName.trim().length < 2) {
      setErrorMsg('Please complete all required institution and contact fields.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phoneNumber.trim())) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(officialEmail.trim())) {
      setErrorMsg('Please enter a valid official email address.');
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
          contactName: contactName.trim(),
          contactRole: contactRole.trim() || 'Principal / Director',
          phoneNumber: phoneNumber.trim(),
          officialEmail: officialEmail.trim(),
          selectedPlan: 'Consultation Page',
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
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <span className="mb-3 inline-block rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              Schedule a Walkthrough
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Talk to a UNIVENTRA Education ERP Specialist
            </h1>
            <p className="mt-4 text-base text-slate-600">
              Share your institution's academic framework and student strength. We'll prepare a tailored 20-minute live walkthrough of UNIVENTRA for your leadership team.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
                <Mail className="mt-0.5 h-5 w-5 text-brand-900" aria-hidden="true" />
                <div>
                  <div className="text-sm font-bold text-slate-900">Institutional Sales &amp; Demos</div>
                  <div className="text-sm text-slate-600">hello@univentra.in &bull; Shanix Digital Technologies</div>
                </div>
              </div>
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
                <Phone className="mt-0.5 h-5 w-5 text-brand-900" aria-hidden="true" />
                <div>
                  <div className="text-sm font-bold text-slate-900">Onboarding &amp; Implementation Desk</div>
                  <div className="text-sm text-slate-600">Mon&ndash;Sat &bull; 9:30 AM to 6:30 PM IST</div>
                </div>
              </div>
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 text-brand-900" aria-hidden="true" />
                <div>
                  <div className="text-sm font-bold text-slate-900">Engineering &amp; Operations</div>
                  <div className="text-sm text-slate-600">India &bull; Serving Schools, Colleges &amp; Multi-Campus Trusts</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            {bookingId ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-semantic-emerald">
                  <Check className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="mb-2 text-2xl font-bold text-slate-900">Consultation Scheduled</h2>
                <p className="text-sm text-slate-600">
                  Reference ID <strong className="tabular-nums text-brand-900">{bookingId}</strong> has been logged. Our specialist will reach out shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="mb-2 text-xl font-bold text-slate-900">Book Your Live Demo</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-900">Institution Name *</label>
                    <input
                      type="text"
                      value={institutionName}
                      onChange={(e) => setInstitutionName(e.target.value)}
                      placeholder="e.g., Vignan Public School"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-900">Institution Type *</label>
                    <select
                      value={institutionType}
                      onChange={(e) => setInstitutionType(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
                    >
                      <option value="">Select type...</option>
                      <option value="School">School (CBSE / ICSE / State)</option>
                      <option value="College">Degree / Engineering College</option>
                      <option value="University">Autonomous University</option>
                      <option value="Group">Multi-Campus Group</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-900">Student Strength *</label>
                    <select
                      value={studentStrength}
                      onChange={(e) => setStudentStrength(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
                    >
                      <option value="">Select strength...</option>
                      <option value="Up to 500">Up to 500</option>
                      <option value="500 – 1,500">500 – 1,500</option>
                      <option value="1,500 – 5,000">1,500 – 5,000</option>
                      <option value="5,000+">5,000+ (Multi-Campus)</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-900">Contact Name *</label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-900">Role / Designation</label>
                    <input
                      type="text"
                      value={contactRole}
                      onChange={(e) => setContactRole(e.target.value)}
                      placeholder="Principal / Director"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-900">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="9876543210"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-900">Official Email *</label>
                    <input
                      type="email"
                      value={officialEmail}
                      onChange={(e) => setOfficialEmail(e.target.value)}
                      placeholder="admin@institution.edu.in"
                      className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-semantic-crimson">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700-cta disabled:opacity-65"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {submitting ? 'Submitting...' : 'Request Institutional Demo'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
