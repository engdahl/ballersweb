import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — Ballers",
  description:
    "Terms of service for using Ballers and the Ballers website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-bg-deep pt-24 pb-16 md:pt-28 md:pb-24">
        <article className="mx-auto max-w-[720px] px-4 md:px-6">
          <h1 className="mb-8 text-3xl font-bold text-text-primary md:text-4xl font-[family-name:var(--font-heading)]">
            Terms of Service
          </h1>

          <div className="space-y-6 text-text-secondary leading-relaxed font-[family-name:var(--font-reading)]">
            <p>
              <strong className="text-text-primary">
                Last updated: April 2026
              </strong>
            </p>

            <p>
              These Terms of Service (&quot;Terms&quot;) govern your use of the
              Ballers website operated by Engdahl Media (&quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;).
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Acceptance of Terms
            </h2>
            <p>
              By accessing or using our website, you agree to be bound by these
              Terms. If you do not agree with any part of these Terms, you may
              not access the website.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Use of the Website
            </h2>
            <p>
              The Ballers website is a marketing and informational site for the
              Ballers mobile application. By signing up for our waitlist, you
              consent to receiving email communications about the Ballers launch.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Intellectual Property
            </h2>
            <p>
              The content, design, graphics, and other materials on this website
              are owned by Engdahl Media and are protected by applicable
              intellectual property laws. You may not reproduce, distribute, or
              create derivative works without our prior written consent.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Limitation of Liability
            </h2>
            <p>
              The website and its content are provided &quot;as is&quot; without
              warranties of any kind. Engdahl Media shall not be liable for any
              damages arising from the use or inability to use the website.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Changes to Terms
            </h2>
            <p>
              We reserve the right to modify these Terms at any time. Changes
              will be effective immediately upon posting to the website. Your
              continued use of the website constitutes acceptance of the updated
              Terms.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Governing Law
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with
              the laws of Sweden, without regard to conflict of law provisions.
            </p>

            <h2 className="pt-4 text-xl font-bold text-text-primary font-[family-name:var(--font-heading)]">
              Contact
            </h2>
            <p>
              For any questions about these Terms, contact us at{" "}
              <a
                href="mailto:legal@ballers.app"
                className="text-accent hover:underline"
              >
                legal@ballers.app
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
