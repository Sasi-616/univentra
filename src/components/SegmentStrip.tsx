const segments = [
  'CBSE & ICSE Schools',
  'State Board Institutions',
  'Engineering & Degree Colleges',
  'Autonomous Universities',
  'Multi-Campus Trusts',
];

export function SegmentStrip() {
  return (
    <section className="border-y border-slate-200/70 bg-[#F8FAFC] py-8" aria-label="Supported Institution Segments">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-slate-500">
          TRUSTED ARCHITECTURE FOR EVERY EDUCATIONAL INSTITUTION
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {segments.map((item) => (
            <div
              key={item}
              className="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight text-slate-600 sm:text-base"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
