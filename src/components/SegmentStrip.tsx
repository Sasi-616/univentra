const segments = [
  'CBSE & ICSE Schools',
  'State Board Institutions',
  'Engineering & Degree Colleges',
  'Autonomous Universities',
  'Multi-Campus Trusts',
];

export function SegmentStrip() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-7" aria-label="Supported Institution Segments">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-slate-500">
          Engineered for Indian academic frameworks &amp; multi-campus governance
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {segments.map((item) => (
            <div
              key={item}
              className="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight text-slate-500 sm:text-base"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
