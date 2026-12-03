import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';

export function LoginPage() {
  const [subdomain, setSubdomain] = useState('');
  const [role, setRole] = useState<'staff' | 'family'>('staff');
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const slug = subdomain.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (slug.length < 3) {
      setStatus({ type: 'err', msg: 'Please enter a valid 3+ character institution code (e.g., vignan).' });
      return;
    }
    const portalLabel = role === 'staff' ? 'Admin & Staff SSO' : 'Student & Parent Portal';
    setStatus({
      type: 'ok',
      msg: `Tenant ${slug}.univentra.in verified for ${portalLabel}. Redirecting to your campus workspace...`,
    });
  };

  return (
    <section className="flex min-h-[75vh] items-center bg-slate-50 py-16">
      <div className="mx-auto w-full max-w-[460px] px-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-900">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">Institution Workspace Login</h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Enter your campus code to reach your isolated UNIVENTRA portal.
            </p>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setRole('staff')}
              className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition-all ${
                role === 'staff' ? 'bg-brand-900 text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              Admin / Staff
            </button>
            <button
              type="button"
              onClick={() => setRole('family')}
              className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition-all ${
                role === 'family' ? 'bg-brand-900 text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              Student / Parent
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="workspace-slug" className="mb-1.5 block text-xs font-semibold text-slate-900">
                Institution Code / Subdomain
              </label>
              <div className="flex items-center overflow-hidden rounded-lg border border-slate-200 focus-within:border-brand-600 focus-within:ring-3 focus-within:ring-brand-600/15">
                <input
                  id="workspace-slug"
                  type="text"
                  value={subdomain}
                  onChange={(e) => setSubdomain(e.target.value)}
                  placeholder="vignan"
                  className="w-full px-3 py-2.5 text-sm text-slate-900 focus:outline-none"
                />
                <span className="border-l border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-500">
                  .univentra.in
                </span>
              </div>
            </div>

            {status && (
              <div
                className={`rounded-lg px-3.5 py-2.5 text-xs font-medium ${
                  status.type === 'ok'
                    ? 'border border-emerald-200 bg-emerald-50 text-semantic-emerald'
                    : 'border border-red-200 bg-red-50 text-semantic-crimson'
                }`}
              >
                {status.msg}
              </div>
            )}

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700-cta"
            >
              Continue to Portal <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Not onboarded yet?{' '}
            <Link to="/contact" className="font-semibold text-brand-600 underline">
              Schedule a live demo
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
