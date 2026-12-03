export function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-14 sm:px-6">
      <div className="rounded-[2rem] bg-white p-8 sm:p-12">
        <span className="mb-3 inline-block rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
          Data Governance
        </span>
        <h1 className="mb-3 text-3xl font-bold text-[#0F172A] sm:text-4xl">
          UNIVENTRA Privacy Policy
        </h1>
        <p className="mb-8 text-sm text-slate-500">
          Effective Date: January 1, 2026 &bull; Operated by Shanix Digital Technologies
        </p>

        <div className="space-y-6 text-sm leading-relaxed text-[#475569] sm:text-[15px]">
          <div>
            <h2 className="mb-2 text-lg font-bold text-[#0F172A]">1. Multi-Tenant Student Data Isolation</h2>
            <p>
              Each subscribing school, college, or university operates inside a logically isolated tenant boundary enforced via PostgreSQL Row-Level Security (RLS). Student, parent, and staff records belonging to one institution are never accessible to another tenant or used for third-party advertising.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-[#0F172A]">2. Institutional Ownership &amp; DPDP Readiness</h2>
            <p>
              The subscribing educational institution remains the Data Fiduciary for all learner and staff records entered into UNIVENTRA. Shanix Digital Technologies acts strictly as a Data Processor, providing exportable records, role-based access controls, and immutable audit logs aligned with India&apos;s Digital Personal Data Protection (DPDP) Act.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-[#0F172A]">3. Encryption &amp; Payment Security</h2>
            <p>
              All portal traffic is encrypted via TLS 1.3 and stored data is encrypted at rest using AES-256. Online fee transactions are processed directly through PCI-DSS compliant gateways (Razorpay and Cashfree); UNIVENTRA does not store card numbers or UPI PINs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
