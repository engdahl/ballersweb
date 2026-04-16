function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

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

export default function Footer() {
  return (
    <footer className="bg-bg-footer py-12 md:py-16" role="contentinfo">
      <div className="mx-auto max-w-[1200px] px-4 text-center md:px-6">
        <a
          href="#hero"
          className="mb-6 inline-block text-lg font-bold text-text-primary font-[family-name:var(--font-heading)]"
          aria-label="Ballers home"
        >
          ballers
        </a>

        <div className="mb-6 flex items-center justify-center gap-4">
          <a
            href="/privacy"
            className="text-sm text-text-muted transition-colors hover:text-text-secondary"
          >
            Privacy Policy
          </a>
          <span className="text-text-muted" aria-hidden="true">
            ·
          </span>
          <a
            href="/terms"
            className="text-sm text-text-muted transition-colors hover:text-text-secondary"
          >
            Terms of Service
          </a>
        </div>

        <div className="mb-8 flex items-center justify-center gap-5">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Ballers on Instagram"
            className="text-text-muted transition-colors hover:text-text-secondary"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Ballers on X"
            className="text-text-muted transition-colors hover:text-text-secondary"
          >
            <XIcon className="h-5 w-5" />
          </a>
        </div>

        <p className="text-sm text-text-muted">
          © {new Date().getFullYear()} Engdahl Media
        </p>
      </div>
    </footer>
  );
}
