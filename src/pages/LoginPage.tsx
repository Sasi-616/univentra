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
      setStatus({ type: 'err', msg: 'Please enter a valid 3+ character institution code (e.g., stxaviers).' });
      return;
    }
    const portalLabel = role === 'staff' ? 'Admin & Staff SSO' : 'Student & Parent Portal';
    setStatus({
      type: 'ok',
      msg: `Tenant ${slug}.univentra.in verified for ${portalLabel}. Redirecting to your campus workspace...`,
    });
  };

  return (
    <section className="flex min-h-[75vh] items-center py-16">
      <div className="mx-auto w-full max-w-[460px] px-4">
        <div className="rounded-[2rem] bg-white p-8 shadow-2xs sm:p-10">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#EEF2FF] text-[#1E3A8A]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-[#0F172A]">Institution Workspace Login</h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Enter your campus code to reach your isolated UNIVENTRA portal.
            </p>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-full bg-[#F4F4F4] p-1">
            <button
              type="button"
              onClick={() => setRole('staff')}
              className={`cursor-pointer rounded-full py-2 text-xs font-semibold transition-all ${
                role === 'staff' ? 'bg-[#0F172A] text-white' : 'text-slate-600'
              }`}
            >
              Admin / Staff
            </button>
            <button
              type="button"
              onClick={() => setRole('family')}
              className={`cursor-pointer rounded-full py-2 text-xs font-semibold transition-all ${
                role === 'family' ? 'bg-[#0F172A] text-white' : 'text-slate-600'
              }`}
            >
              Student / Parent
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="workspace-slug" className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                Institution Code / Subdomain
              </label>
              <div className="flex items-center overflow-hidden rounded-xl bg-[#F4F4F4] focus-within:ring-2 focus-within:ring-[#2563EB]">
                <input
                  id="workspace-slug"
                  type="text"
                  value={subdomain}
                  onChange={(e) => setSubdomain(e.target.value)}
                  placeholder="stxaviers"
                  className="w-full bg-transparent px-4 py-3 text-sm text-[#0F172A] focus:outline-none"
                />
                <span className="px-3.5 text-xs font-medium text-slate-500">.univentra.in</span>
              </div>
            </div>

            {status && (
              <div
                className={`rounded-xl px-4 py-2.5 text-xs font-medium ${
                  status.type === 'ok'
                    ? 'bg-emerald-50 text-[#059669]'
                    : 'bg-red-50 text-[#DC2626]'
                }`}
              >
                {status.msg}
              </div>
            )}

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
            >
              <span>Continue to Portal</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Not onboarded yet?{' '}
            <Link to="/contact" className="font-semibold text-[#2563EB] underline">
              Schedule a live demo
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
