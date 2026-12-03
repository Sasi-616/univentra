import { Check, Minus } from 'lucide-react';
import { Pricing } from '../components/Pricing';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaBanner } from '../components/CtaBanner';

interface PricingPageProps {
  onOpenDemo: (plan?: string) => void;
}

const matrixRows = [
  { feature: 'Student Information System (SIS)', starter: true, pro: true, ent: true },
  { feature: 'Daily & Period Attendance', starter: true, pro: true, ent: true },
  { feature: 'Fee Ledgers & GST Receipts', starter: true, pro: true, ent: true },
  { feature: 'Online Admissions & Merit Lists', starter: false, pro: true, ent: true },
  { feature: 'CBSE / ICSE & CBCS CGPA Exams', starter: false, pro: true, ent: true },
  { feature: 'Razorpay & Cashfree UPI Auto-Sync', starter: false, pro: true, ent: true },
  { feature: 'Faculty HR, Leave & Payroll', starter: false, pro: true, ent: true },
  { feature: 'QR-Verified TCs & Certificates', starter: false, pro: true, ent: true },
  { feature: 'Multi-Campus Super Admin Switcher', starter: false, pro: false, ent: true },
  { feature: 'Biometric / RFID & Live GPS APIs', starter: false, pro: false, ent: true },
  { feature: 'Custom White-Label Domain', starter: false, pro: false, ent: true },
];

const addons = [
  { name: 'Biometric & RFID Bridge', price: '₹2,500 / device / year', desc: 'Push-API sync for eSSL & Hikvision hardware.' },
  { name: 'WhatsApp Business Pack', price: '₹0.45 / conversation', desc: 'Automated absence, fee reminder & circular alerts.' },
  { name: 'Branded Mobile Apps (iOS/Android)', price: 'Custom Annual Add-on', desc: 'Your institution name & icon on Play Store & App Store.' },
];

export function PricingPage({ onOpenDemo }: PricingPageProps) {
  return (
    <>
      <div className="pt-4">
        <Pricing onOpenDemo={onOpenDemo} />
      </div>

      {/* Feature-by-Feature Matrix */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Detailed Module Comparison Matrix
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Compare every capability across Starter, Professional, and Enterprise tiers.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-5 py-4">Capability</th>
                  <th className="px-5 py-4 text-center">Starter</th>
                  <th className="px-5 py-4 text-center text-brand-900">Professional</th>
                  <th className="px-5 py-4 text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {matrixRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-medium text-slate-800">{row.feature}</td>
                    {[row.starter, row.pro, row.ent].map((included, i) => (
                      <td key={i} className="px-5 py-3.5 text-center">
                        {included ? (
                          <Check className="mx-auto h-4 w-4 text-semantic-emerald" aria-label="Included" />
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-slate-300" aria-label="Not included" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add-On Modules */}
          <div className="mt-14">
            <h3 className="mb-6 text-center text-xl font-bold text-slate-900">
              Optional Hardware &amp; Messaging Add-Ons
            </h3>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {addons.map((a) => (
                <div key={a.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <div className="text-sm font-bold text-slate-900">{a.name}</div>
                  <div className="tabular-nums mt-1 text-base font-bold text-brand-900">{a.price}</div>
                  <p className="mt-2 text-xs text-slate-600">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion />
      <CtaBanner onOpenDemo={onOpenDemo} />
    </>
  );
}
