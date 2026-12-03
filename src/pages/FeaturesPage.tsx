import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2, UserPlus, Database, Fingerprint, CalendarClock, Award,
  IndianRupee, Users, BookOpen, Library, Bus, Home,
  Package, QrCode, LifeBuoy, BarChart3, MessageSquare, ShieldCheck, ArrowRight
} from 'lucide-react';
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
  icon: typeof Building2;
  cat: Exclude<Category, 'All'>;
  title: string;
  desc: string;
}[] = [
  { icon: Building2, cat: 'Campus Operations', title: 'Institution & Multi-Campus Management', desc: 'Configure academic years, branches, departments, shifts, and campus-wide holidays from one master console.' },
  { icon: UserPlus, cat: 'Admissions & SIS', title: 'Online Admissions & Enquiries', desc: 'Branded application forms, Razorpay application fee collection, merit-list publishing, and 1-click enrollment.' },
  { icon: Database, cat: 'Admissions & SIS', title: 'Student Information System (SIS)', desc: '360° learner profiles with APAAR/ABC IDs, Aadhaar masking, sibling links, and verified document vaults.' },
  { icon: Fingerprint, cat: 'Attendance & Exams', title: 'Biometric, RFID & QR Attendance', desc: 'Auto-sync eSSL/Hikvision punches and 10-second mobile roll call with instant parent WhatsApp alerts.' },
  { icon: CalendarClock, cat: 'Academics', title: 'Timetable & Substitution Builder', desc: 'Conflict-free teacher, room, and lab scheduling with automated proxy alerts when faculty are on leave.' },
  { icon: Award, cat: 'Attendance & Exams', title: 'Examinations & CGPA Engine', desc: 'Hall tickets, seating plans, internal/external marks moderation, CBSE report cards, and University CBCS CGPA.' },
  { icon: IndianRupee, cat: 'Finance & HR', title: 'Fee Structures & GST Receipts', desc: 'Term/installment fee heads, RTE/merit concessions, auto-late fines, and instant UPI/card receipts.' },
  { icon: Users, cat: 'Finance & HR', title: 'Faculty HR, Leave & Payroll', desc: 'Biometric-linked payroll runs, PF/ESI/PT/TDS computation, digital payslips, and CL/EL/DL approvals.' },
  { icon: BookOpen, cat: 'Academics', title: 'LMS, Homework & Lesson Plans', desc: 'Share lecture PDFs, recorded links, online quizzes, and track unit-wise syllabus completion.' },
  { icon: Library, cat: 'Campus Operations', title: 'Barcode Library Management', desc: 'ISBN cataloging, student/staff issue limits, OPAC search, and automated overdue fine sync to fee ledgers.' },
  { icon: Bus, cat: 'Campus Operations', title: 'GPS Transport & Fleet Tracking', desc: 'Route-stop mapping, driver compliance reminders, transport fee linking, and live bus ETA for parents.' },
  { icon: Home, cat: 'Campus Operations', title: 'Hostel, Room & Mess Billing', desc: 'Block/bed allocation, biometric hostel gate logs, visitor passes, and monthly mess bill generation.' },
  { icon: Package, cat: 'Campus Operations', title: 'Central Store & Inventory', desc: 'Vendor purchase orders, lab/uniform stock registers, department issue requests, and low-stock alerts.' },
  { icon: QrCode, cat: 'Certificates & Analytics', title: 'QR-Verified Certificates & TCs', desc: 'Tamper-proof Transfer Certificates, Bonafide, Study, and Character certificates with public QR verification.' },
  { icon: MessageSquare, cat: 'Academics', title: 'WhatsApp, SMS & Notice Hub', desc: 'DLT-compliant SMS and WhatsApp Business API broadcasts for circulars, PTMs, and fee reminders.' },
  { icon: LifeBuoy, cat: 'Campus Operations', title: 'Parent & Student Helpdesk', desc: 'Categorized ticket routing for transport, fee queries, and IT support with SLA tracking.' },
  { icon: BarChart3, cat: 'Certificates & Analytics', title: 'NAAC, UDISE+ & Custom Reports', desc: 'One-click Excel/PDF exports for statutory audits, UDISE+, AISHE, and Tally accounting ledgers.' },
  { icon: ShieldCheck, cat: 'Certificates & Analytics', title: '22+ Roles & Immutable Audit Logs', desc: 'Granular module-level permissions and timestamped audit trails for every grade, fee, or TC action.' },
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
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F8FAFC] to-white pt-16 pb-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-3 inline-block rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
            18+ Integrated Modules
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            Every Campus Workflow, Engineered to Work Together
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#475569] sm:text-lg">
            Filter across academic, admissions, attendance, finance, campus, and analytics modules built for Indian institutions.
          </p>

          <div className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  selectedCat === cat
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(({ icon: Icon, cat, title, desc }) => (
              <motion.article
                key={title}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-[#2563EB]/40 hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#EEF2FF] text-[#1E3A8A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                    {cat}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#0F172A]">{title}</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-[#475569]">{desc}</p>
                <button
                  type="button"
                  onClick={() => onOpenDemo()}
                  className="inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  See module in live demo <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner onOpenDemo={onOpenDemo} />
    </>
  );
}
