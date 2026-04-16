"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DeviceMockup, {
  DeviceMockupProfile,
  DeviceMockupVenue,
} from "./DeviceMockup";

const screens: { label: string; content: React.ReactNode }[] = [
  {
    label: "Browse open matches near you",
    content: null,
  },
  {
    label: "Your stats, badges, and rating — all in one place",
    content: <DeviceMockupProfile />,
  },
  {
    label: "Real venues with reviews and upcoming games",
    content: <DeviceMockupVenue />,
  },
  {
    label: "Activity details and player slots",
    content: <DeviceMockupActivityDetail />,
  },
  {
    label: "Filter matches by sport, level, and venue",
    content: <DeviceMockupFilters />,
  },
];

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

const springTransition = {
  type: "spring" as const,
  stiffness: 260,
  damping: 30,
  mass: 0.9,
};

const softSpring = {
  type: "spring" as const,
  stiffness: 200,
  damping: 26,
  mass: 0.8,
};

function getDesktopValues(offset: number) {
  const absOffset = Math.abs(offset);

  if (absOffset > 2) {
    return {
      x: offset * 350,
      rotateY: offset > 0 ? -15 : 15,
      scale: 0.4,
      opacity: 0,
    };
  }

  return {
    x: offset * 310,
    rotateY: offset === 0 ? 0 : offset > 0 ? -15 : 15,
    scale: absOffset === 0 ? 1 : absOffset === 1 ? 0.82 : 0.64,
    opacity: absOffset === 0 ? 1 : absOffset === 1 ? 0.65 : 0.35,
  };
}

function getMobileValues(offset: number) {
  const absOffset = Math.abs(offset);

  if (absOffset > 1) {
    return {
      x: offset * 260,
      rotateY: offset > 0 ? -18 : 18,
      scale: 0.4,
      opacity: 0,
    };
  }

  return {
    x: offset * 220,
    rotateY: offset === 0 ? 0 : offset > 0 ? -18 : 18,
    scale: absOffset === 0 ? 1 : 0.75,
    opacity: absOffset === 0 ? 1 : 0.4,
  };
}

function shortestOffset(itemIndex: number, center: number, total: number) {
  let offset = itemIndex - center;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export default function AppPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchDelta = useRef(0);
  const wheelAccum = useRef(0);
  const wheelTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const total = screens.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setActiveIndex(mod(index, total));
      setTimeout(
        () => setIsTransitioning(false),
        prefersReducedMotion ? 50 : 500
      );
    },
    [isTransitioning, total, prefersReducedMotion]
  );

  const goNext = useCallback(
    () => goTo(activeIndex + 1),
    [activeIndex, goTo]
  );
  const goPrev = useCallback(
    () => goTo(activeIndex - 1),
    [activeIndex, goTo]
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (
        !containerRef.current?.contains(document.activeElement) &&
        document.activeElement !== containerRef.current
      )
        return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function handleWheel(e: WheelEvent) {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!isHorizontal) return;

      e.preventDefault();
      wheelAccum.current += e.deltaX;
      clearTimeout(wheelTimeout.current);

      wheelTimeout.current = setTimeout(() => {
        if (wheelAccum.current > 40) goNext();
        else if (wheelAccum.current < -40) goPrev();
        wheelAccum.current = 0;
      }, 80);
    }

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [goNext, goPrev]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
    touchDelta.current = 0;
  }

  function handleTouchMove(e: React.TouchEvent) {
    touchDelta.current = e.touches[0].clientX - touchStartX.current;
  }

  function handleTouchEnd() {
    if (touchDelta.current > 50) goPrev();
    else if (touchDelta.current < -50) goNext();
    touchDelta.current = 0;
  }

  const resolvedSpring = prefersReducedMotion
    ? { duration: 0 }
    : springTransition;

  const resolvedSoft = prefersReducedMotion
    ? { duration: 0 }
    : softSpring;

  return (
    <section
      className="bg-bg-deep py-16 md:py-24 overflow-hidden"
      aria-label="App preview"
      id="preview"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-6">
        <h2 className="mb-10 text-center text-2xl font-bold text-text-primary md:mb-16 md:text-4xl font-[family-name:var(--font-heading)]">
          A look at what&apos;s coming.
        </h2>

        <div
          ref={containerRef}
          className="relative"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="App screenshots"
        >
          {/* Arrows */}
          <motion.button
            onClick={goPrev}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="absolute left-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-border bg-bg-section/80 p-2 text-text-secondary backdrop-blur-sm transition-colors hover:border-accent hover:text-text-primary md:left-4 md:p-3"
            aria-label="Previous screenshot"
          >
            <ChevronLeft
              size={20}
              strokeWidth={1.5}
              className="md:h-6 md:w-6"
            />
          </motion.button>

          <motion.button
            onClick={goNext}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="absolute right-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-border bg-bg-section/80 p-2 text-text-secondary backdrop-blur-sm transition-colors hover:border-accent hover:text-text-primary md:right-4 md:p-3"
            aria-label="Next screenshot"
          >
            <ChevronRight
              size={20}
              strokeWidth={1.5}
              className="md:h-6 md:w-6"
            />
          </motion.button>

          {/* Desktop carousel — render all items, animate by offset */}
          <div
            className="hidden md:flex md:items-center md:justify-center"
            style={{ minHeight: 700 }}
          >
            <div className="relative flex items-center justify-center w-full">
              {screens.map((screen, index) => {
                const offset = shortestOffset(index, activeIndex, total);
                const absOffset = Math.abs(offset);
                const visible = absOffset <= 2;
                const zIndex = visible ? 10 - absOffset : 0;
                const blur = absOffset >= 2 ? 2 : 0;
                const values = getDesktopValues(offset);

                return (
                  <motion.div
                    key={index}
                    animate={{
                      x: values.x,
                      rotateY: values.rotateY,
                      scale: values.scale,
                      opacity: values.opacity,
                    }}
                    transformTemplate={(_props, transform) =>
                      `perspective(1200px) ${transform}`
                    }
                    transition={resolvedSpring}
                    className="absolute will-change-transform"
                    style={{
                      zIndex,
                      filter: blur > 0 ? `blur(${blur}px)` : undefined,
                      pointerEvents: offset === 0 ? "auto" : "none",
                    }}
                    aria-hidden={offset !== 0}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${total}`}
                  >
                    <DeviceMockup>{screen.content}</DeviceMockup>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Mobile carousel */}
          <div
            className="flex items-center justify-center md:hidden"
            style={{ minHeight: 620 }}
          >
            <div className="relative flex items-center justify-center w-full">
              {screens.map((screen, index) => {
                const offset = shortestOffset(index, activeIndex, total);
                const absOffset = Math.abs(offset);
                const visible = absOffset <= 1;
                const zIndex = visible ? 10 - absOffset : 0;
                const values = getMobileValues(offset);

                return (
                  <motion.div
                    key={`m-${index}`}
                    animate={{
                      x: values.x,
                      rotateY: values.rotateY,
                      scale: values.scale,
                      opacity: values.opacity,
                    }}
                    transformTemplate={(_props, transform) =>
                      `perspective(1000px) ${transform}`
                    }
                    transition={resolvedSoft}
                    className="absolute will-change-transform"
                    style={{
                      zIndex,
                      pointerEvents: offset === 0 ? "auto" : "none",
                    }}
                    aria-hidden={offset !== 0}
                  >
                    <DeviceMockup>{screen.content}</DeviceMockup>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Animated label */}
        <div className="mt-4 h-12 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.3,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="text-center text-sm text-text-secondary md:text-base"
            >
              {screens[activeIndex].label}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div
          className="mt-4 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Carousel navigation"
        >
          {screens.map((_, index) => (
            <button
              key={index}
              role="tab"
              aria-selected={activeIndex === index}
              aria-label={`Go to slide ${index + 1}`}
              className="relative flex items-center justify-center h-5 px-1"
              onClick={() => goTo(index)}
            >
              <motion.div
                className="rounded-full"
                animate={{
                  width: activeIndex === index ? 24 : 8,
                  backgroundColor:
                    activeIndex === index ? "#CC5500" : "#333333",
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 400, damping: 28 }
                }
                style={{ height: 8 }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function DeviceMockupActivityDetail() {
  return (
    <div className="flex h-full flex-col bg-[#101020]">
      <div className="flex items-center justify-between px-6 pt-10 pb-2">
        <div className="h-2 w-10 rounded-full bg-white/10" />
        <div className="h-2 w-14 rounded-full bg-white/10" />
      </div>

      <div className="px-4 pt-3">
        <div className="mb-1 h-3.5 w-36 rounded bg-white/30" />
        <div className="mb-3 flex items-center gap-2">
          <div className="h-5 w-14 rounded-full bg-accent/30" />
          <div className="h-2 w-20 rounded bg-white/10" />
        </div>

        <div className="mb-4 rounded-lg bg-white/5 p-3">
          <div className="mb-1 h-2.5 w-28 rounded bg-white/20" />
          <div className="h-2 w-20 rounded bg-white/10" />
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg bg-white/5 p-2 text-center">
              <div className="mx-auto mb-1 h-4 w-4 rounded bg-accent/20" />
              <div className="mx-auto h-2 w-10 rounded bg-white/10" />
            </div>
          ))}
        </div>

        <div className="mb-2 h-2.5 w-20 rounded bg-white/20" />
        <div className="mb-4 flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center">
              <div
                className={`mb-1 h-10 w-10 rounded-full ${
                  i <= 2
                    ? "bg-accent/25"
                    : "border border-dashed border-white/20 bg-transparent"
                }`}
              />
              <div className="h-1.5 w-8 rounded bg-white/10" />
            </div>
          ))}
        </div>

        <div className="h-10 w-full rounded-lg bg-accent/40" />
      </div>

      <div className="mt-auto flex items-center justify-around border-t border-white/5 px-4 py-3">
        <div className="h-5 w-5 rounded bg-accent/30" />
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-white/10" />
      </div>
    </div>
  );
}

function DeviceMockupFilters() {
  return (
    <div className="flex h-full flex-col bg-[#101020]">
      <div className="flex items-center justify-between px-6 pt-10 pb-2">
        <div className="h-2 w-10 rounded-full bg-white/10" />
        <div className="h-2 w-14 rounded-full bg-white/10" />
      </div>

      <div className="px-4 pt-3">
        <div className="mb-4 h-3 w-16 rounded bg-white/20" />

        <div className="mb-4 flex h-9 items-center rounded-lg bg-white/5 px-3">
          <div className="h-3.5 w-3.5 rounded bg-white/10" />
          <div className="ml-2 h-2 w-20 rounded bg-white/10" />
        </div>

        <div className="mb-3 h-2.5 w-12 rounded bg-white/15" />
        <div className="mb-4 grid grid-cols-2 gap-2">
          {["Padel", "Tennis", "Badminton", "Squash"].map((sport, i) => (
            <div
              key={sport}
              className={`flex items-center gap-2 rounded-lg p-2 ${
                i === 0
                  ? "border border-accent/40 bg-accent/10"
                  : "bg-white/5"
              }`}
            >
              <div
                className={`h-4 w-4 rounded ${i === 0 ? "bg-accent/40" : "bg-white/10"}`}
              />
              <div className="h-2 w-12 rounded bg-white/15" />
            </div>
          ))}
        </div>

        <div className="mb-3 h-2.5 w-20 rounded bg-white/15" />
        <div className="mb-4 rounded-lg bg-white/5 p-3">
          <div className="mb-2 flex justify-between">
            <div className="h-2 w-8 rounded bg-white/10" />
            <div className="h-2 w-8 rounded bg-white/10" />
          </div>
          <div className="relative h-1 rounded-full bg-white/10">
            <div className="absolute left-[20%] right-[30%] h-1 rounded-full bg-accent/40" />
            <div className="absolute left-[20%] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-accent" />
            <div className="absolute right-[30%] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-accent" />
          </div>
        </div>

        <div className="mb-3 h-2.5 w-10 rounded bg-white/15" />
        <div className="mb-4 flex gap-2">
          {["Today", "Tomorrow", "This week"].map((d, i) => (
            <div
              key={d}
              className={`rounded-full px-3 py-1.5 ${
                i === 0 ? "bg-accent/20" : "bg-white/5"
              }`}
            >
              <div className="h-2 w-10 rounded bg-white/15" />
            </div>
          ))}
        </div>

        <div className="h-10 w-full rounded-lg bg-accent/40" />
      </div>

      <div className="mt-auto flex items-center justify-around border-t border-white/5 px-4 py-3">
        <div className="h-5 w-5 rounded bg-accent/30" />
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-white/10" />
        <div className="h-5 w-5 rounded bg-white/10" />
      </div>
    </div>
  );
}
