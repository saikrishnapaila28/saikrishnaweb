import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/portfolio";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  SITE_CONFIG.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  keywords: [
    "Sai Krishna Paila",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Automation",
    "Creative Technologist",
    "Next.js",
    "TypeScript",
    "Remotion",
    "Three.js",
    "Kubernetes",
    "New Delhi",
  ],
  authors: [{ name: SITE_CONFIG.name, url: siteUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/`,
  },
  icons: {
    icon: "/sk-logo.png",
    shortcut: "/sk-logo.png",
    apple: "/sk-logo.png",
  },
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: `${SITE_CONFIG.siteUrl}/`,
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "_p2XQ-QnEbHnL-Yr8bJaP5UINxi3tHvdW8K68qITg-A",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: SITE_CONFIG.name,
        jobTitle: "Software Engineer",
        description: SITE_CONFIG.description,
        url: `${SITE_CONFIG.siteUrl}/`,
        email: `mailto:${SITE_CONFIG.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "New Delhi",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: "Gridixa",
          url: "https://www.gridixa.in",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "IILM University, Greater Noida",
        },
        knowsAbout: [
          "Full-Stack Web Development",
          "Next.js",
          "TypeScript",
          "Python",
          "Docker",
          "Kubernetes",
          "AI Automation",
          "Remotion",
          "Three.js",
          "Machine Learning",
        ],
        sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
      },
      {
        "@type": "WebSite",
        name: SITE_CONFIG.name,
        url: `${SITE_CONFIG.siteUrl}/`,
        description: SITE_CONFIG.description,
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-paper text-ink min-h-dvh font-sans">
        {children}
      </body>
    </html>
  );
}
