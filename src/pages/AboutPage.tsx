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
      <section className="mx-auto max-w-(--container-page) px-5 pt-12 pb-10 md:px-10 lg:pt-16 xl:px-20">
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_34.75rem]">
          <div>
            <span className="mb-3 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
              About UNIVENTRA
            </span>
            <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
              Education. Administration. Connected.
            </h1>
          </div>
          <p className="self-end text-base leading-relaxed text-[#475569] sm:text-lg">
            UNIVENTRA is built by Shanix Digital Technologies to replace fragmented spreadsheets and legacy desktop software with one unified, audit-ready cloud ERP.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="rounded-[1.5rem] bg-white p-8">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-[#EEF2FF] text-[#1E3A8A]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mb-2.5 text-xl font-bold text-[#0F172A]">{title}</h2>
              <p className="text-sm leading-relaxed text-[#475569] sm:text-[15px]">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner onOpenDemo={onOpenDemo} />
    </>
  );
}
