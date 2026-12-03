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
      <Pricing onOpenDemo={onOpenDemo} />

      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="rounded-[2rem] bg-white p-7 sm:p-12">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-3xl">
              Detailed Module Comparison Matrix
            </h2>
            <p className="mt-2 text-sm text-[#475569] sm:text-base">
              Compare every capability across Starter, Professional, and Enterprise tiers.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#F4F4F4] text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-5 py-4">Capability</th>
                  <th className="px-5 py-4 text-center">Starter</th>
                  <th className="px-5 py-4 text-center text-[#1E3A8A]">Professional</th>
                  <th className="px-5 py-4 text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {matrixRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-medium text-[#0F172A]">{row.feature}</td>
                    {[row.starter, row.pro, row.ent].map((included, i) => (
                      <td key={i} className="px-5 py-3.5 text-center">
                        {included ? (
                          <Check className="mx-auto h-4 w-4 text-[#059669]" aria-label="Included" />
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

          <div className="mt-12">
            <h3 className="mb-6 text-center text-xl font-bold text-[#0F172A]">
              Optional Hardware &amp; Messaging Add-Ons
            </h3>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {addons.map((a) => (
                <div key={a.name} className="rounded-2xl bg-[#F4F4F4] p-6">
                  <div className="text-sm font-bold text-[#0F172A]">{a.name}</div>
                  <div className="tabular-nums mt-1 text-base font-bold text-[#1E3A8A]">{a.price}</div>
                  <p className="mt-2 text-xs text-slate-600">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion onOpenDemo={onOpenDemo} />
      <CtaBanner onOpenDemo={onOpenDemo} />
    </>
  );
}
