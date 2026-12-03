import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CtaBanner } from '../components/CtaBanner';

interface FeaturesPageProps {
  onOpenDemo: (plan?: string) => void;
}

type Category =
  | 'All'
  | 'Academics'
  | 'Admissions & SIS'
  | 'Attendance & Exams'
  | 'Finance & HR'
  | 'Campus Operations'
  | 'Certificates & Analytics';

const allModules: {
  dot: string;
  cat: Exclude<Category, 'All'>;
  title: string;
  desc: string;
}[] = [
  { dot: 'bg-[#2563EB]', cat: 'Campus Operations', title: 'Institution & Multi-Campus Management', desc: 'Configure academic years, branches, departments, shifts, and campus-wide holidays from one master console.' },
  { dot: 'bg-[#059669]', cat: 'Admissions & SIS', title: 'Online Admissions & Enquiries', desc: 'Branded application forms, Razorpay application fee collection, merit-list publishing, and 1-click enrollment.' },
  { dot: 'bg-[#1E3A8A]', cat: 'Admissions & SIS', title: 'Student Information System (SIS)', desc: '360° learner profiles with APAAR/ABC IDs, Aadhaar masking, sibling links, and verified document vaults.' },
  { dot: 'bg-[#F97316]', cat: 'Attendance & Exams', title: 'Biometric, RFID & QR Attendance', desc: 'Auto-sync eSSL/Hikvision punches and 10-second mobile roll call with instant parent WhatsApp alerts.' },
  { dot: 'bg-[#7C3AED]', cat: 'Academics', title: 'Timetable & Substitution Builder', desc: 'Conflict-free teacher, room, and lab scheduling with automated proxy alerts when faculty are on leave.' },
  { dot: 'bg-[#2563EB]', cat: 'Attendance & Exams', title: 'Examinations & CGPA Engine', desc: 'Hall tickets, seating plans, internal/external marks moderation, CBSE report cards, and University CBCS CGPA.' },
  { dot: 'bg-[#059669]', cat: 'Finance & HR', title: 'Fee Structures & GST Receipts', desc: 'Term/installment fee heads, RTE/merit concessions, auto-late fines, and instant UPI/card receipts.' },
  { dot: 'bg-[#1E3A8A]', cat: 'Finance & HR', title: 'Faculty HR, Leave & Payroll', desc: 'Biometric-linked payroll runs, PF/ESI/PT/TDS computation, digital payslips, and CL/EL/DL approvals.' },
  { dot: 'bg-[#F97316]', cat: 'Academics', title: 'LMS, Homework & Lesson Plans', desc: 'Share lecture PDFs, recorded links, online quizzes, and track unit-wise syllabus completion.' },
  { dot: 'bg-[#7C3AED]', cat: 'Campus Operations', title: 'Barcode Library Management', desc: 'ISBN cataloging, student/staff issue limits, OPAC search, and automated overdue fine sync to fee ledgers.' },
  { dot: 'bg-[#2563EB]', cat: 'Campus Operations', title: 'GPS Transport & Fleet Tracking', desc: 'Route-stop mapping, driver compliance reminders, transport fee linking, and live bus ETA for parents.' },
  { dot: 'bg-[#059669]', cat: 'Campus Operations', title: 'Hostel, Room & Mess Billing', desc: 'Block/bed allocation, biometric hostel gate logs, visitor passes, and monthly mess bill generation.' },
  { dot: 'bg-[#1E3A8A]', cat: 'Campus Operations', title: 'Central Store & Inventory', desc: 'Vendor purchase orders, lab/uniform stock registers, department issue requests, and low-stock alerts.' },
  { dot: 'bg-[#F97316]', cat: 'Certificates & Analytics', title: 'QR-Verified Certificates & TCs', desc: 'Tamper-proof Transfer Certificates, Bonafide, Study, and Character certificates with public QR verification.' },
  { dot: 'bg-[#7C3AED]', cat: 'Academics', title: 'WhatsApp, SMS & Notice Hub', desc: 'DLT-compliant SMS and WhatsApp Business API broadcasts for circulars, PTMs, and fee reminders.' },
  { dot: 'bg-[#2563EB]', cat: 'Campus Operations', title: 'Parent & Student Helpdesk', desc: 'Categorized ticket routing for transport, fee queries, and IT support with SLA tracking.' },
  { dot: 'bg-[#059669]', cat: 'Certificates & Analytics', title: 'NAAC, UDISE+ & Custom Reports', desc: 'One-click Excel/PDF exports for statutory audits, UDISE+, AISHE, and Tally accounting ledgers.' },
  { dot: 'bg-[#1E3A8A]', cat: 'Certificates & Analytics', title: '22+ Roles & Immutable Audit Logs', desc: 'Granular module-level permissions and timestamped audit trails for every grade, fee, or TC action.' },
];

const categories: Category[] = [
  'All',
  'Academics',
  'Admissions & SIS',
  'Attendance & Exams',
  'Finance & HR',
  'Campus Operations',
  'Certificates & Analytics',
];

export function FeaturesPage({ onOpenDemo }: FeaturesPageProps) {
  const [selectedCat, setSelectedCat] = useState<Category>('All');
  const filtered = selectedCat === 'All' ? allModules : allModules.filter((m) => m.cat === selectedCat);

  return (
    <>
      <section className="mx-auto max-w-(--container-page) px-5 pt-12 pb-10 md:px-10 lg:pt-16 xl:px-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-3 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
            18+ Integrated Modules
          </span>
          <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
            Every Campus Workflow, Engineered to Work Together
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#475569] sm:text-lg">
            Filter across academic, admissions, attendance, finance, campus, and analytics modules built for Indian institutions.
          </p>

          <div className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-full bg-white p-1.5 shadow-2xs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  selectedCat === cat
                    ? 'bg-[#0F172A] text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-(--container-page) px-5 pb-16 md:px-10 xl:px-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ dot, cat, title, desc }) => (
            <motion.article
              key={title}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col justify-between rounded-[1.5rem] bg-white p-8 transition-shadow hover:shadow-lg"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className={`h-3 w-3 rounded-full ${dot}`} aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-500">{cat}</span>
                </div>
                <h2 className="mb-3 text-xl font-bold text-[#0F172A]">{title}</h2>
                <p className="text-sm leading-relaxed text-[#475569]">{desc}</p>
              </div>

              <div className="mt-8 flex justify-end">
                <Link
                  to="/contact"
                  aria-label={`Request demo for ${title}`}
                  className="grid h-11 w-14 place-items-center rounded-full border border-[#0F172A]/30 text-[#0F172A] transition-colors hover:border-[#0F172A] hover:bg-[#0F172A] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <CtaBanner onOpenDemo={onOpenDemo} />
    </>
  );
}
