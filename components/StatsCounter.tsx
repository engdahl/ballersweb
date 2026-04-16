"use client";

import { useEffect, useRef, useState } from "react";

interface StatsCounterProps {
  target: number;
  threshold?: number;
}

export default function StatsCounter({
  target,
  threshold = 100,
}: StatsCounterProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true);
          animateCount();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    const el = ref.current;
    if (el) observer.observe(el);

    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasAnimated]);

  function animateCount() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    const duration = 1500;
    const start = performance.now();

    function step(currentTime: number) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  if (target < threshold) {
    return (
      <section className="bg-bg-primary py-20 md:py-24" aria-label="Social proof">
        <div className="mx-auto max-w-[1200px] px-4 text-center md:px-6">
          <p className="text-xl font-semibold text-text-primary md:text-2xl font-[family-name:var(--font-heading)]">
            Join the first wave of players getting early access.
          </p>
          <p className="mt-2 text-text-muted">Be part of the launch.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-bg-primary py-20 md:py-24" aria-label="Social proof" id="social-proof">
      <div
        ref={ref}
        className="mx-auto max-w-[1200px] px-4 text-center md:px-6"
      >
        <p className="text-4xl font-bold text-text-primary md:text-5xl font-[family-name:var(--font-heading)]">
          <span className="tabular-nums">{count.toLocaleString()}</span>{" "}
          <span className="text-2xl font-semibold text-text-secondary md:text-3xl">
            players
          </span>
        </p>
        <p className="mt-1 text-lg text-text-secondary md:text-xl">
          have already signed up.
        </p>
        <p className="mt-4 text-text-muted">Be part of the launch.</p>
      </div>
    </section>
  );
}
