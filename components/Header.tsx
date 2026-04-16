"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const heroHeight = window.innerHeight * 0.8;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      const footerEl = document.querySelector("footer");
      const footerVisible = footerEl
        ? footerEl.getBoundingClientRect().top < window.innerHeight
        : false;

      if (currentScrollY > heroHeight) {
        setIsSticky(true);
        setIsVisible(currentScrollY < lastScrollY && !footerVisible);
      } else {
        setIsSticky(false);
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  function scrollToForm() {
    const hero = document.getElementById("hero");
    if (hero) {
      hero.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-200 ease-out ${
        isSticky
          ? isVisible
            ? "translate-y-0"
            : "-translate-y-full"
          : ""
      }`}
      style={{
        backgroundColor: isSticky ? "rgba(16, 16, 16, 0.95)" : "transparent",
        backdropFilter: isSticky ? "blur(8px)" : "none",
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 md:h-16 md:px-6">
        <a
          href="#hero"
          className="text-xl font-bold tracking-tight text-text-primary font-[family-name:var(--font-heading)]"
          aria-label="Ballers home"
        >
          ballers
        </a>

        <button
          onClick={scrollToForm}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent font-[family-name:var(--font-heading)]"
        >
          Get early access
        </button>
      </div>
    </header>
  );
}
