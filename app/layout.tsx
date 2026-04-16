import type { Metadata } from "next";
import { Quicksand, DM_Sans } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin", "latin-ext"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-reading",
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Ballers — Find Your Next Racket Sports Opponent",
  description:
    "Join the waitlist for Ballers — the app that matches you with racket sports players at your level, at real venues near you. Padel, tennis, badminton, squash.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://ballers.app"
  ),
  openGraph: {
    title: "Ballers — Find Your Next Racket Sports Opponent",
    description:
      "The app that matches you with racket sports players at your level. Padel, tennis, badminton, squash. Free.",
    url: "/",
    siteName: "Ballers",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ballers — Find your next racket sports opponent",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ballers — Find Your Next Racket Sports Opponent",
    description:
      "The app that matches you with racket sports players at your level. Padel, tennis, badminton, squash. Free.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${quicksand.variable} ${dmSans.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Ballers",
              applicationCategory: "SportsApplication",
              operatingSystem: "iOS, Android",
              description:
                "Find racket sports opponents at your level, at real venues near you. Padel, tennis, badminton, squash.",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
