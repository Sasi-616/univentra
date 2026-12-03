import { ShieldCheck, Database, FileCheck2, Building2 } from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';

interface AboutPageProps {
  onOpenDemo: (plan?: string) => void;
}

const pillars = [
  {
    icon: Database,
    title: 'PostgreSQL Row-Level Security (RLS)',
    desc: 'Every school, college, and trust operates inside a strict tenant_id boundary enforced at the database engine layer—making cross-tenant data leakage impossible.',
  },
  {
    icon: FileCheck2,
    title: 'India Regulatory Readiness',
    desc: 'Built-in fields and export schemas for UDISE+, AISHE, APAAR/ABC IDs, NAAC SSR metrics, CBSE scholastic/co-scholastic grading, and University CBCS CGPA.',
  },
  {
    icon: ShieldCheck,
    title: 'DPDP Act & Immutable Audit Trails',
    desc: 'TLS 1.3 encryption in transit, AES-256 at rest, Aadhaar/PAN masking, and timestamped audit logs for every fee edit, grade override, or TC issuance.',
  },
  {
    icon: Building2,
    title: 'Engineered by Shanix Digital Technologies',
    desc: 'Backed by Shanix Digital Technologies (shanixdigitaltechnologies.in), combining enterprise cloud engineering with deep domain expertise in Indian education.',
  },
];

export function AboutPage({ onOpenDemo }: AboutPageProps) {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white pt-16 pb-14">
        <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6">
          <span className="mb-3 inline-block rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            About UNIVENTRA
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Education. Administration. Connected.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
            UNIVENTRA is built by Shanix Digital Technologies to replace fragmented spreadsheets and legacy desktop software with one unified, audit-ready cloud ERP.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs"
              >
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-900">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mb-2 text-xl font-bold text-slate-900">{title}</h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner onOpenDemo={onOpenDemo} />
    </>
  );
}
