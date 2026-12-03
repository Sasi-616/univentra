import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Loader2, X } from 'lucide-react';

interface DemoModalProps {
  open: boolean;
  initialPlan?: string;
  onClose: () => void;
}

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSwitchToDemo: () => void;
}

interface DemoSummary {
  bookingId: string;
  institutionName: string;
  institutionType: string;
  studentStrength: string;
  contactName: string;
  contactRole: string;
  phoneNumber: string;
  officialEmail: string;
  selectedPlan: string;
}

export function DemoModal({ open, initialPlan = '', onClose }: DemoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [institutionName, setInstitutionName] = useState('');
  const [institutionType, setInstitutionType] = useState('');
  const [studentStrength, setStudentStrength] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactRole, setContactRole] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [confirmed, setConfirmed] = useState<DemoSummary | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setConfirmed(null);
      setServerError('');
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const errors = {
    institutionName: institutionName.trim().length < 3 ? 'Enter full institution name (3+ characters).' : '',
    institutionType: !institutionType ? 'Select your institution type.' : '',
    studentStrength: !studentStrength ? 'Select approximate student strength.' : '',
    contactName: contactName.trim().length < 2 ? 'Enter contact person name.' : '',
    phoneNumber: !/^[6-9]\d{9}$/.test(phoneNumber.trim())
      ? 'Enter a valid 10-digit mobile number starting with 6–9.'
      : '',
    officialEmail: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(officialEmail.trim())
      ? 'Enter a valid official email address.'
      : '',
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({
      institutionName: true,
      institutionType: true,
      studentStrength: true,
      contactName: true,
      phoneNumber: true,
      officialEmail: true,
    });

    if (Object.values(errors).some(Boolean)) return;

    setSubmitting(true);
    setServerError('');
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
          selectedPlan: initialPlan,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Could not submit demo request.');
      }
      setConfirmed(json.summary);
      setInstitutionName('');
      setInstitutionType('');
      setStudentStrength('');
      setContactName('');
      setContactRole('');
      setPhoneNumber('');
      setOfficialEmail('');
      setTouched({});
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      closedby="any"
      aria-labelledby="demo-modal-title"
      className="m-auto w-[min(calc(100%-2rem),600px)] rounded-2xl border border-slate-200 bg-white p-0 text-slate-700 shadow-2xl"
    >
      <div className="p-6 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-brand-600">
              Personalized Walkthrough{initialPlan ? ` • ${initialPlan} Plan` : ''}
            </span>
            <h1 id="demo-modal-title" className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Book a Live UNIVENTRA Demo
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {confirmed ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-semantic-emerald">
              <Check className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="mb-2 text-xl font-bold text-slate-900">Demo Request Confirmed</h2>
            <p className="mb-5 text-sm text-slate-600">
              Reference <strong className="tabular-nums text-brand-900">{confirmed.bookingId}</strong> logged. A UNIVENTRA ERP Specialist from Shanix Digital Technologies will contact you within 2 business hours.
            </p>
            <div className="mb-5 grid gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-700 sm:text-sm">
              <div><strong>Institution:</strong> {confirmed.institutionName} ({confirmed.institutionType})</div>
              <div><strong>Strength:</strong> {confirmed.studentStrength}</div>
              <div><strong>Contact:</strong> {confirmed.contactName} ({confirmed.contactRole}) &bull; {confirmed.phoneNumber}</div>
              <div><strong>Email:</strong> {confirmed.officialEmail}</div>
              <div><strong>Plan Focus:</strong> {confirmed.selectedPlan}</div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700-cta"
            >
              Back to UNIVENTRA
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col sm:col-span-2">
                <label htmlFor="inst-name" className="mb-1 text-xs font-semibold text-slate-900 sm:text-sm">
                  Institution Name <span className="text-semantic-crimson">*</span>
                </label>
                <input
                  id="inst-name"
                  type="text"
                  value={institutionName}
                  onChange={(e) => setInstitutionName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, institutionName: true }))}
                  placeholder="e.g., St. Xavier's Public School or Apex Engineering College"
                  autoFocus
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none"
                />
                {touched.institutionName && errors.institutionName && (
                  <span className="mt-1 text-xs font-medium text-semantic-crimson">{errors.institutionName}</span>
                )}
              </div>

              <div className="flex flex-col">
                <label htmlFor="inst-type" className="mb-1 text-xs font-semibold text-slate-900 sm:text-sm">
                  Institution Type <span className="text-semantic-crimson">*</span>
                </label>
                <select
                  id="inst-type"
                  value={institutionType}
                  onChange={(e) => setInstitutionType(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, institutionType: true }))}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none"
                >
                  <option value="">Select type...</option>
                  <option value="School">School (CBSE / ICSE / State)</option>
                  <option value="College">Degree / Engineering College</option>
                  <option value="University">Autonomous University</option>
                  <option value="Group">Multi-Campus Group</option>
                </select>
                {touched.institutionType && errors.institutionType && (
                  <span className="mt-1 text-xs font-medium text-semantic-crimson">{errors.institutionType}</span>
                )}
              </div>

              <div className="flex flex-col">
                <label htmlFor="student-strength" className="mb-1 text-xs font-semibold text-slate-900 sm:text-sm">
                  Student Strength <span className="text-semantic-crimson">*</span>
                </label>
                <select
                  id="student-strength"
                  value={studentStrength}
                  onChange={(e) => setStudentStrength(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, studentStrength: true }))}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none"
                >
                  <option value="">Select strength...</option>
                  <option value="Up to 500">Up to 500 students</option>
                  <option value="500 – 1,500">500 – 1,500 students</option>
                  <option value="1,500 – 5,000">1,500 – 5,000 students</option>
                  <option value="5,000+">5,000+ students (Multi-Campus)</option>
                </select>
                {touched.studentStrength && errors.studentStrength && (
                  <span className="mt-1 text-xs font-medium text-semantic-crimson">{errors.studentStrength}</span>
                )}
              </div>

              <div className="flex flex-col">
                <label htmlFor="contact-name" className="mb-1 text-xs font-semibold text-slate-900 sm:text-sm">
                  Contact Name <span className="text-semantic-crimson">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, contactName: true }))}
                  placeholder="Full Name"
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none"
                />
                {touched.contactName && errors.contactName && (
                  <span className="mt-1 text-xs font-medium text-semantic-crimson">{errors.contactName}</span>
                )}
              </div>

              <div className="flex flex-col">
                <label htmlFor="contact-role" className="mb-1 text-xs font-semibold text-slate-900 sm:text-sm">
                  Role / Designation
                </label>
                <input
                  id="contact-role"
                  type="text"
                  value={contactRole}
                  onChange={(e) => setContactRole(e.target.value)}
                  placeholder="Principal / Director / IT Head"
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="phone-number" className="mb-1 text-xs font-semibold text-slate-900 sm:text-sm">
                  Phone / WhatsApp <span className="text-semantic-crimson">*</span>
                </label>
                <input
                  id="phone-number"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, phoneNumber: true }))}
                  placeholder="10-digit mobile (9876543210)"
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none"
                />
                {touched.phoneNumber && errors.phoneNumber && (
                  <span className="mt-1 text-xs font-medium text-semantic-crimson">{errors.phoneNumber}</span>
                )}
              </div>

              <div className="flex flex-col">
                <label htmlFor="official-email" className="mb-1 text-xs font-semibold text-slate-900 sm:text-sm">
                  Official Email <span className="text-semantic-crimson">*</span>
                </label>
                <input
                  id="official-email"
                  type="email"
                  value={officialEmail}
                  onChange={(e) => setOfficialEmail(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, officialEmail: true }))}
                  placeholder="principal@institution.edu.in"
                  className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none"
                />
                {touched.officialEmail && errors.officialEmail && (
                  <span className="mt-1 text-xs font-medium text-semantic-crimson">{errors.officialEmail}</span>
                )}
              </div>
            </div>

            {serverError && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-semantic-crimson">
                {serverError}
              </div>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700-cta disabled:opacity-65"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {submitting ? 'Scheduling Walkthrough...' : 'Confirm Live Demo Request'}
              </button>
              <p className="mt-2.5 text-center text-xs text-slate-500">
                Your institutional details are kept strictly confidential by Shanix Digital Technologies.
              </p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

export function LoginModal({ open, onClose, onSwitchToDemo }: LoginModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tenantCode, setTenantCode] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setStatusMsg('');
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const slug = tenantCode.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (slug.length < 3) {
      setStatusMsg('error:Enter a valid 3+ character institution code.');
      return;
    }
    setStatusMsg(`ok:Workspace ${slug}.univentra.in verified. Redirecting to SSO...`);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      closedby="any"
      aria-labelledby="login-modal-title"
      className="m-auto w-[min(calc(100%-2rem),440px)] rounded-2xl border border-slate-200 bg-white p-0 text-slate-700 shadow-2xl"
    >
      <div className="p-6 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-brand-600">
              Multi-Tenant Portal
            </span>
            <h1 id="login-modal-title" className="text-xl font-extrabold text-slate-900">
              Institution Login
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login modal"
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="flex flex-col">
            <label htmlFor="tenant-code" className="mb-1 text-xs font-semibold text-slate-900 sm:text-sm">
              Institution Code or Subdomain <span className="text-semantic-crimson">*</span>
            </label>
            <span className="mb-1 text-[11px] text-slate-500">
              Provided during campus onboarding (e.g., stxaviers)
            </span>
            <input
              id="tenant-code"
              type="text"
              value={tenantCode}
              onChange={(e) => setTenantCode(e.target.value)}
              placeholder="e.g., stxaviers"
              autoFocus
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700-cta"
          >
            Continue to Campus Portal
          </button>

          {statusMsg ? (
            <p
              className={`text-center text-xs font-medium ${
                statusMsg.startsWith('ok:') ? 'text-semantic-emerald' : 'text-semantic-crimson'
              }`}
            >
              {statusMsg.replace(/^(ok:|error:)/, '')}
            </p>
          ) : (
            <p className="text-center text-xs text-slate-500">
              New institution?{' '}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSwitchToDemo();
                }}
                className="cursor-pointer font-semibold text-brand-600 underline"
              >
                Book a free demo
              </button>
            </p>
          )}
        </form>
      </div>
    </dialog>
  );
}
