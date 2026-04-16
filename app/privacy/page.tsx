import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Ballers",
  description:
    "How Ballers handles your data. Our privacy policy covers data collection, usage, and your rights under GDPR.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-bg-deep pt-24 pb-16 md:pt-28 md:pb-24">
        <article className="mx-auto max-w-[720px] px-4 md:px-6">
          <h1 className="mb-8 text-3xl font-bold text-text-primary md:text-4xl font-[family-name:var(--font-heading)]">
            Privacy Policy
          </h1>

          <div className="space-y-6 text-text-secondary leading-relaxed font-[family-name:var(--font-reading)]">
            <p>
              <strong className="text-text-primary">
                Last updated: April 2026
              </strong>
            </p>

            <p>
              Engdahl Media (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
              operates the Ballers website and mobile application. This Privacy
              Policy explains how we collect, use, and protect your information.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              What We Collect
            </h2>
            <p>
              <strong className="text-text-primary">Email address:</strong> When
              you sign up for our waitlist, we collect your email address. This
              is the only personal data we collect through the website.
            </p>
            <p>
              <strong className="text-text-primary">Analytics data:</strong> We
              use privacy-friendly analytics (Plausible) that do not use cookies
              and do not track individual users. We collect aggregate data such
              as page views, referral sources, and country.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              How We Use Your Data
            </h2>
            <p>
              We use your email address solely to send you updates about the
              Ballers launch. We do not sell, share, or rent your email address
              to third parties.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Third-Party Services
            </h2>
            <p>
              We use the following third-party services to operate our website:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong className="text-text-primary">Loops</strong> — email
                marketing platform for managing our waitlist
              </li>
              <li>
                <strong className="text-text-primary">Vercel</strong> — website
                hosting
              </li>
              <li>
                <strong className="text-text-primary">Plausible</strong> —
                privacy-friendly, cookieless analytics
              </li>
            </ul>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Cookies
            </h2>
            <p>
              Our website does not use cookies for analytics or tracking. We use
              Plausible Analytics, which is cookieless and GDPR-compliant by
              design.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Your Rights (GDPR)
            </h2>
            <p>
              Under the General Data Protection Regulation (GDPR), you have the
              right to:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Withdraw consent at any time</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>
            <p>
              To exercise any of these rights, contact us at{" "}
              <a
                href="mailto:privacy@ballers.app"
                className="text-accent hover:underline"
              >
                privacy@ballers.app
              </a>
              .
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Data Retention
            </h2>
            <p>
              We retain your email address until you unsubscribe or request
              deletion. You can unsubscribe at any time using the link in any
              email we send you.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Contact
            </h2>
            <p>
              If you have questions about this privacy policy, contact us at{" "}
              <a
                href="mailto:privacy@ballers.app"
                className="text-accent hover:underline"
              >
                privacy@ballers.app
              </a>
              .
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
