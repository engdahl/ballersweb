import {
  Scale,
  MessageCircleX,
  MapPinOff,
  SearchX,
  Target,
  MapPin,
  TrendingUp,
  Users,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EmailSignupForm from "@/components/EmailSignupForm";
import DeviceMockup from "@/components/DeviceMockup";
import SportsStrip from "@/components/SportsStrip";
import AppPreview from "@/components/AppPreview";
import StatsCounter from "@/components/StatsCounter";
import ExitIntentModal from "@/components/ExitIntentModal";
import AnimatedSection from "@/components/AnimatedSection";

const painPoints = [
  {
    icon: Scale,
    text: "Tired of mismatched games?",
  },
  {
    icon: MessageCircleX,
    text: "Done with flaky WhatsApp groups?",
  },
  {
    icon: MapPinOff,
    text: "New city, no one to play with?",
  },
  {
    icon: SearchX,
    text: "Want to play more but can't find opponents?",
  },
];

const solutionCards = [
  {
    icon: Target,
    title: "Match your level",
    description:
      "Set your skill per sport. Find players who match. No more mismatched games.",
  },
  {
    icon: MapPin,
    title: "Real venues near you",
    description:
      "Browse open games at actual sports centers. See what's happening, join a slot, show up.",
  },
  {
    icon: TrendingUp,
    title: "Track everything",
    description:
      "ELO ratings, win/loss stats, badges. Watch yourself improve over time.",
  },
  {
    icon: Users,
    title: "Build your network",
    description:
      "Add friends. See head-to-head stats. Keep the rivalry alive.",
  },
];

export default function Home() {
  return (
    <>
      <Header />

      <main id="main-content">
        {/* Section 1: HERO */}
        <section
          id="hero"
          className="relative flex min-h-screen items-center bg-bg-deep overflow-hidden"
        >
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-bg-deep via-bg-deep to-bg-primary/30" />

          <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center gap-8 px-4 pt-20 pb-16 md:flex-row md:gap-12 md:px-6 md:pt-24 lg:gap-16">
            {/* Text + Form */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="mb-4 text-4xl font-bold leading-[1.1] tracking-tight text-text-primary md:text-5xl lg:text-[56px] font-[family-name:var(--font-heading)]">
                Your next opponent is
                <br />
                <span className="text-accent">already waiting.</span>
              </h1>

              <p className="mb-8 text-lg text-text-secondary md:text-xl md:max-w-lg">
                Ballers matches you with racket sports players at your level, at
                real venues near you. Padel, tennis, badminton, squash.
              </p>

              <div className="md:max-w-md">
                <EmailSignupForm source="hero" />
              </div>
            </div>

            {/* Device Mockup */}
            <div className="flex-shrink-0 md:flex-1 md:flex md:justify-end">
              <DeviceMockup animate />
            </div>
          </div>
        </section>

        {/* Section 2: PAIN POINTS */}
        <AnimatedSection>
          <section
            className="bg-bg-primary py-16 md:py-20"
            aria-label="Common pain points"
            id="pain-points"
          >
            <div className="mx-auto max-w-[800px] px-4 md:px-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
                {painPoints.map((point) => (
                  <div key={point.text} className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <point.icon
                        size={28}
                        strokeWidth={1.5}
                        className="text-accent"
                      />
                    </div>
                    <p className="text-lg text-text-secondary font-[family-name:var(--font-body)]">
                      {point.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Section 3: THE SOLUTION */}
        <AnimatedSection>
          <section
            className="bg-bg-deep py-16 md:py-24"
            aria-label="What Ballers does"
            id="solution"
          >
            <div className="mx-auto max-w-[1200px] px-4 md:px-6">
              <h2 className="mb-10 text-center text-2xl font-bold text-text-primary md:mb-14 md:text-4xl font-[family-name:var(--font-heading)]">
                This is what Ballers does.
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {solutionCards.map((card) => (
                  <div
                    key={card.title}
                    className="group rounded-xl border border-border bg-bg-section p-6 transition-colors duration-200 hover:border-accent"
                  >
                    <card.icon
                      size={28}
                      strokeWidth={1.5}
                      className="mb-4 text-accent"
                    />
                    <h3 className="mb-2 text-lg font-bold text-text-primary font-[family-name:var(--font-heading)]">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 text-center">
                <a
                  href="#hero"
                  className="inline-flex items-center gap-1 text-accent transition-colors hover:underline font-[family-name:var(--font-heading)] font-semibold"
                >
                  Get early access →
                </a>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Section 4: SPORTS */}
        <SportsStrip />

        {/* Section 5: APP PREVIEW */}
        <AppPreview />

        {/* Section 6: SOCIAL PROOF */}
        <StatsCounter target={47} threshold={100} />

        {/* Section 7: FINAL CTA */}
        <section
          className="relative bg-bg-deep py-16 md:py-24"
          aria-label="Sign up"
          id="cta"
        >
          {/* Glow effect */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[400px] rounded-full opacity-20 blur-[100px]"
            style={{ backgroundColor: "#CC5500" }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-lg px-4 text-center md:px-6">
            <h2 className="mb-3 text-2xl font-bold text-text-primary md:text-4xl font-[family-name:var(--font-heading)]">
              Don&apos;t miss the launch.
            </h2>
            <p className="mb-8 text-text-secondary md:text-lg">
              Sign up now. Get notified. Get early access.
            </p>

            <EmailSignupForm
              source="footer"
              trustLine="We'll only email you about the launch. Unsubscribe anytime."
            />
          </div>
        </section>
      </main>

      <Footer />

      {/* Exit Intent Modal - Desktop Only */}
      <ExitIntentModal />

      {/* Skip to content link */}
      <a
        href="#main-content"
        className="fixed top-0 left-0 z-[200] -translate-y-full bg-accent px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
    </>
  );
}
