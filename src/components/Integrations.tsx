import { CreditCard, IndianRupee, MessageSquare, Fingerprint, Mail, LayoutGrid } from 'lucide-react';

const integrations = [
  { icon: CreditCard, name: 'Razorpay', desc: 'Instant fee settlements & webhooks' },
  { icon: IndianRupee, name: 'Cashfree & UPI', desc: 'Zero-friction QR & AutoPay mandates' },
  { icon: MessageSquare, name: 'WhatsApp Business API', desc: 'Automated absence, fee & circular alerts' },
  { icon: Fingerprint, name: 'Biometric & RFID', desc: 'eSSL, Hikvision & Smart Card sync' },
  { icon: Mail, name: 'SMS & SMTP Gateways', desc: 'DLT-compliant transactional OTPs & mail' },
  { icon: LayoutGrid, name: 'Google Workspace & M365', desc: 'Single Sign-On & classroom sync' },
];

export function Integrations() {
  return (
    <section id="integrations" className="border-y border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Connected Ecosystem
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Pre-Integrated with the Tools Indian Campuses Rely On
          </h2>
          <p className="mt-3.5 text-base text-slate-600 sm:text-lg">
            Plug into your existing payment gateways, biometric hardware, and messaging providers without custom API development.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {integrations.map(({ icon: Icon, name, desc }) => (
            <div
              key={name}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-900">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">{name}</h4>
                <p className="text-xs text-slate-500 sm:text-[13px]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
