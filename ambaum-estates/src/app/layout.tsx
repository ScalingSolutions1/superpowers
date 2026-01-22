import type { Metadata, Viewport } from "next";
import "./globals.css";

// Metadata configuration
export const metadata: Metadata = {
  title: {
    default: "Ambaum Estates | Luxury Real Estate in Costa del Sol",
    template: "%s | Ambaum Estates",
  },
  description:
    "Dutch Standards, Mediterranean Living. Discover luxury villas, apartments, and penthouses in Marbella, Puerto Banús, and the Costa del Sol. Expert guidance for international buyers.",
  keywords: [
    "luxury real estate",
    "Costa del Sol",
    "Marbella",
    "property for sale",
    "Spanish property",
    "villas Marbella",
    "apartments Costa del Sol",
    "Dutch real estate agent Spain",
    "international buyers Spain",
    "Golden Mile",
    "Puerto Banús",
    "Nueva Andalucía",
  ],
  authors: [{ name: "Ambaum Estates" }],
  creator: "Ambaum Estates",
  publisher: "Ambaum Estates",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://ambaumestates.com"
  ),
  alternates: {
    canonical: "/",
    languages: {
      en: "/en",
      nl: "/nl",
      de: "/de",
      es: "/es",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: ["nl_NL", "de_DE", "es_ES"],
    url: "/",
    siteName: "Ambaum Estates",
    title: "Ambaum Estates | Luxury Real Estate in Costa del Sol",
    description:
      "Dutch Standards, Mediterranean Living. Discover luxury villas, apartments, and penthouses in Marbella and the Costa del Sol.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ambaum Estates - Luxury Real Estate in Costa del Sol",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ambaum Estates | Luxury Real Estate in Costa del Sol",
    description:
      "Dutch Standards, Mediterranean Living. Discover luxury properties in Marbella and the Costa del Sol.",
    images: ["/images/og-image.jpg"],
    creator: "@AmbaumEstates",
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
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/manifest.json",
  category: "real estate",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#1e3a5f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// JSON-LD structured data for organization
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Ambaum Estates",
  description:
    "Luxury real estate agency specializing in Costa del Sol properties. Dutch Standards, Mediterranean Living.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ambaumestates.com",
  logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://ambaumestates.com"}/images/logos/logo.png`,
  image: `${process.env.NEXT_PUBLIC_SITE_URL || "https://ambaumestates.com"}/images/og-image.jpg`,
  telephone: "+34 XXX XXX XXX",
  email: "info@ambaumestates.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "",
    addressLocality: "Marbella",
    addressRegion: "Málaga",
    postalCode: "29602",
    addressCountry: "ES",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.5092,
    longitude: -4.8862,
  },
  areaServed: [
    {
      "@type": "City",
      name: "Marbella",
    },
    {
      "@type": "AdministrativeArea",
      name: "Costa del Sol",
    },
  ],
  priceRange: "€€€€",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "14:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/ambaumestates",
    "https://www.facebook.com/ambaumestates",
    "https://www.linkedin.com/company/ambaumestates",
    "https://www.youtube.com/@ambaumestates",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Load Google Fonts via CSS */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="font-body antialiased bg-cream text-charcoal">
        {children}
      </body>
    </html>
  );
}
