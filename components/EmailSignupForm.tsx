"use client";

import { useState, useRef, useEffect } from "react";
import { Check, Loader2, Link2, MessageCircle } from "lucide-react";
import { getUtmParams } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

interface EmailSignupFormProps {
  source: "hero" | "footer" | "exit-modal";
  trustLine?: string;
}

export default function EmailSignupForm({
  source,
  trustLine = "Free forever for players. No spam, just launch updates.",
}: EmailSignupFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error" | "duplicate"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUtmParams(getUtmParams());
  }, []);

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://ballers.app";
  const shareText = "I just signed up for Ballers — find your next racket sports opponent. Check it out:";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, ...utmParams }),
      });

      if (res.ok) {
        setStatus("success");
        trackEvent("signup_complete", { source });
      } else if (res.status === 409) {
        setStatus("duplicate");
      } else {
        setStatus("error");
        setErrorMessage("Something went wrong. Try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Try again.");
    }
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      trackEvent("share_click", { platform: "copy" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API not available
    }
  }

  if (status === "success") {
    return (
      <div
        className="animate-fade-in text-center"
        role="status"
        aria-live="polite"
      >
        <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
          <Check className="h-6 w-6 text-accent" strokeWidth={2.5} />
        </div>
        <h3 className="mb-1 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
          You&apos;re in.
        </h3>
        <p className="mb-6 text-text-secondary">
          We&apos;ll let you know when Ballers launches. You&apos;ll be first in
          line.
        </p>

        <p className="mb-3 text-sm font-semibold text-text-secondary">
          Know someone who&apos;d want in?
        </p>
        <div className="flex items-center justify-center gap-3">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("share_click", { platform: "whatsapp" })}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
            aria-label="Share on WhatsApp"
          >
            <MessageCircle size={16} strokeWidth={1.5} />
            WhatsApp
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("share_click", { platform: "twitter" })}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
            aria-label="Share on X"
          >
            <XIcon className="h-4 w-4" />
            Share on X
          </a>
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
            aria-label="Copy link to clipboard"
          >
            <Link2 size={16} strokeWidth={1.5} />
            {copied ? "Copied!" : "Copy link"}
          </button>
        </div>
      </div>
    );
  }

  if (status === "duplicate") {
    return (
      <div
        className="animate-fade-in text-center"
        role="status"
        aria-live="polite"
      >
        <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
          <Check className="h-6 w-6 text-accent" strokeWidth={2.5} />
        </div>
        <p className="text-lg font-semibold text-text-primary font-[family-name:var(--font-heading)]">
          You&apos;re already on the list!
        </p>
        <p className="mt-1 text-text-secondary">
          We&apos;ll be in touch when Ballers launches.
        </p>
      </div>
    );
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 sm:flex-row sm:gap-0"
        noValidate
      >
        <label htmlFor={`email-${source}`} className="sr-only">
          Email address
        </label>
        <input
          ref={inputRef}
          id={`email-${source}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          autoComplete="email"
          aria-describedby={
            errorMessage ? `error-${source}` : `trust-${source}`
          }
          className="h-12 flex-1 rounded-lg border border-border bg-bg-section px-4 text-base text-text-primary placeholder:text-text-muted transition-colors focus:border-accent focus:outline-none sm:rounded-r-none sm:border-r-0 font-[family-name:var(--font-body)]"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-base font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-70 sm:rounded-l-none font-[family-name:var(--font-heading)]"
        >
          {status === "loading" ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            "Get early access"
          )}
        </button>
      </form>

      {errorMessage && (
        <p
          id={`error-${source}`}
          className="mt-2 text-sm text-error"
          role="alert"
        >
          {errorMessage}
        </p>
      )}

      <p
        id={`trust-${source}`}
        className="mt-3 text-center text-sm text-text-muted sm:text-left"
      >
        {trustLine}
      </p>
    </div>
  );
}
