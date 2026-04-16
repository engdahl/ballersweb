const sports = [
  {
    name: "Padel",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-accent">
        <ellipse cx="24" cy="17" rx="10" ry="14" />
        <line x1="24" y1="31" x2="24" y2="45" />
        <circle cx="20" cy="14" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="28" cy="14" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="24" cy="20" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Tennis",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-accent">
        <circle cx="24" cy="24" r="12" />
        <path d="M14 14c5.5 4 10 10 10 10s4.5 6 10 10" />
        <path d="M34 14c-5.5 4-10 10-10 10s-4.5 6-10 10" />
      </svg>
    ),
  },
  {
    name: "Badminton",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-accent">
        <circle cx="24" cy="10" r="5" />
        <path d="M20 14L14 40" />
        <path d="M28 14L34 40" />
        <path d="M24 15V40" />
        <path d="M16 28h16" />
        <path d="M24 40v5" />
      </svg>
    ),
  },
  {
    name: "Squash",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-accent">
        <ellipse cx="24" cy="16" rx="9" ry="12" />
        <line x1="24" y1="28" x2="24" y2="46" />
        <line x1="19" y1="34" x2="29" y2="34" />
      </svg>
    ),
  },
];

export default function SportsStrip() {
  return (
    <section className="bg-bg-primary py-16 md:py-20" aria-label="Supported sports">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {sports.map((sport) => (
            <div key={sport.name} className="flex flex-col items-center gap-2">
              {sport.icon}
              <span className="text-sm text-text-secondary font-[family-name:var(--font-body)]">
                {sport.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
