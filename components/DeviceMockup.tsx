interface DeviceMockupProps {
  screenColor?: string;
  label?: string;
  className?: string;
  animate?: boolean;
  children?: React.ReactNode;
}

export default function DeviceMockup({
  screenColor = "#1a1a2e",
  label,
  className,
  animate = false,
  children,
}: DeviceMockupProps) {
  const classes = [
    "flex flex-col items-center",
    animate ? "motion-safe:animate-float" : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <div className="relative rounded-[2.5rem] border-[3px] border-[#2a2a2a] bg-[#1a1a1a] p-2 shadow-2xl shadow-black/50">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-[#1a1a1a]" />

        {/* Screen */}
        <div
          className="relative h-[520px] w-[250px] overflow-hidden rounded-[2rem] sm:h-[580px] sm:w-[280px]"
          style={{ backgroundColor: screenColor }}
        >
          {children || <DeviceMockupPlaceholder />}
        </div>

        {/* Home indicator */}
        <div className="absolute bottom-2 left-1/2 h-1 w-20 -translate-x-1/2 rounded-full bg-[#444]" />
      </div>

      {label && (
        <p className="mt-4 text-center text-sm text-text-secondary">{label}</p>
      )}
    </div>
  );
}

function DeviceMockupPlaceholder() {
  return (
    <div className="flex h-full flex-col">
      {/* Status bar area */}
      <div className="flex items-center justify-between px-6 pt-10 pb-2">
        <div className="h-2 w-10 rounded-full bg-white/10" />
        <div className="h-2 w-14 rounded-full bg-white/10" />
      </div>

      {/* Simulated activities feed */}
      <div className="px-4 pt-4">
        <div className="mb-4 h-3 w-24 rounded bg-white/20" />

        {/* Filter pills */}
        <div className="mb-4 flex gap-2">
          <div className="h-6 w-14 rounded-full bg-accent/30" />
          <div className="h-6 w-16 rounded-full bg-white/10" />
          <div className="h-6 w-12 rounded-full bg-white/10" />
          <div className="h-6 w-18 rounded-full bg-white/10" />
        </div>

        {/* Activity cards */}
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="mb-3 rounded-xl border border-white/5 bg-white/5 p-3"
          >
            <div className="mb-2 flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-accent/20" />
              <div>
                <div className="mb-1 h-2.5 w-20 rounded bg-white/30" />
                <div className="h-2 w-14 rounded bg-white/10" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <div className="h-2 w-10 rounded bg-white/10" />
                <div className="h-2 w-12 rounded bg-white/10" />
              </div>
              <div className="h-6 w-12 rounded-md bg-accent/40" />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom nav */}
      <div className="mt-auto flex items-center justify-around border-t border-white/5 px-4 py-3">
        <div className="h-5 w-5 rounded bg-accent/30" />
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-white/10" />
      </div>
    </div>
  );
}

export function DeviceMockupProfile() {
  return (
    <div className="flex h-full flex-col bg-[#101020]">
      <div className="flex items-center justify-between px-6 pt-10 pb-2">
        <div className="h-2 w-10 rounded-full bg-white/10" />
        <div className="h-2 w-14 rounded-full bg-white/10" />
      </div>

      <div className="flex flex-col items-center px-4 pt-4">
        <div className="mb-3 h-16 w-16 rounded-full bg-accent/20" />
        <div className="mb-1 h-3 w-24 rounded bg-white/30" />
        <div className="mb-4 h-2 w-16 rounded bg-white/10" />

        {/* Stats row */}
        <div className="mb-4 flex w-full justify-around rounded-xl bg-white/5 py-3">
          <div className="text-center">
            <div className="mx-auto mb-1 h-3 w-8 rounded bg-accent/40" />
            <div className="mx-auto h-2 w-6 rounded bg-white/10" />
          </div>
          <div className="text-center">
            <div className="mx-auto mb-1 h-3 w-6 rounded bg-accent/40" />
            <div className="mx-auto h-2 w-8 rounded bg-white/10" />
          </div>
          <div className="text-center">
            <div className="mx-auto mb-1 h-3 w-10 rounded bg-accent/40" />
            <div className="mx-auto h-2 w-6 rounded bg-white/10" />
          </div>
        </div>

        {/* Badges */}
        <div className="mb-4 w-full">
          <div className="mb-2 h-2.5 w-14 rounded bg-white/20" />
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-10 w-10 rounded-lg bg-accent/15"
              />
            ))}
          </div>
        </div>

        {/* Sport levels */}
        <div className="w-full space-y-2">
          {["Padel", "Tennis"].map((sport) => (
            <div
              key={sport}
              className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2"
            >
              <div className="h-2.5 w-12 rounded bg-white/20" />
              <div className="h-5 w-16 rounded-full bg-accent/30" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-around border-t border-white/5 px-4 py-3">
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-accent/30" />
      </div>
    </div>
  );
}

export function DeviceMockupVenue() {
  return (
    <div className="flex h-full flex-col bg-[#101020]">
      <div className="flex items-center justify-between px-6 pt-10 pb-2">
        <div className="h-2 w-10 rounded-full bg-white/10" />
        <div className="h-2 w-14 rounded-full bg-white/10" />
      </div>

      {/* Venue header image */}
      <div className="mx-4 mt-2 h-28 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5" />

      <div className="px-4 pt-3">
        <div className="mb-1 h-3 w-32 rounded bg-white/30" />
        <div className="mb-3 h-2 w-20 rounded bg-white/10" />

        {/* Rating */}
        <div className="mb-4 flex items-center gap-1">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-3 w-3 rounded-sm bg-accent/50" />
          ))}
          <div className="h-3 w-3 rounded-sm bg-white/10" />
          <div className="ml-1 h-2 w-8 rounded bg-white/10" />
        </div>

        {/* Facilities */}
        <div className="mb-4 flex gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-md bg-white/5 px-2 py-1"
            >
              <div className="h-2 w-10 rounded bg-white/10" />
            </div>
          ))}
        </div>

        {/* Upcoming activities */}
        <div className="mb-2 h-2.5 w-28 rounded bg-white/20" />
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="mb-2 flex items-center justify-between rounded-lg border border-white/5 bg-white/5 p-2"
          >
            <div>
              <div className="mb-1 h-2 w-16 rounded bg-white/20" />
              <div className="h-1.5 w-12 rounded bg-white/10" />
            </div>
            <div className="h-5 w-10 rounded bg-accent/30" />
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-around border-t border-white/5 px-4 py-3">
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-accent/30" />
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-white/10" />
      </div>
    </div>
  );
}
