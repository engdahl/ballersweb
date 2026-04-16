"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import EmailSignupForm from "./EmailSignupForm";

export default function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );

    if (isMobile) return;

    const alreadyShown = sessionStorage.getItem("exit_intent_shown");
    if (alreadyShown) return;

    function handleMouseLeave(e: MouseEvent) {
      if (e.clientY <= 0) {
        setIsOpen(true);
        sessionStorage.setItem("exit_intent_shown", "true");
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    }

    const timeout = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 5000);

    return () => {
      clearTimeout(timeout);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  function handleClose() {
    setIsOpen(false);
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Sign up for early access"
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-border bg-bg-section p-6 shadow-2xl md:p-8 motion-safe:animate-scale-in"
        onKeyDown={(e) => {
          if (e.key === "Escape") handleClose();
        }}
      >
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 text-text-muted transition-colors hover:text-text-primary"
          aria-label="Close dialog"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <h2 className="mb-2 text-xl font-bold text-text-primary md:text-2xl font-[family-name:var(--font-heading)]">
          Before you go — want early access?
        </h2>
        <p className="mb-6 text-text-secondary">
          Get notified when Ballers launches. Be first in line.
        </p>

        <EmailSignupForm source="exit-modal" />
      </div>
    </div>
  );
}
