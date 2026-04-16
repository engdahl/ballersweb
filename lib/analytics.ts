type EventProps = Record<string, string | number | boolean>;

export function trackEvent(eventName: string, props?: EventProps) {
  if (typeof window === "undefined") return;

  // Plausible
  const plausible = (window as unknown as { plausible?: (name: string, options?: { props: EventProps }) => void }).plausible;
  if (plausible) {
    plausible(eventName, props ? { props } : undefined);
  }
}
