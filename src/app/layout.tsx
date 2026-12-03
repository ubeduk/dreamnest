import type { Metadata } from "next";
import Script from "next/script";
import JsonLd from "@/components/JsonLd";
import AiConcierge from "@/components/AiConcierge";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { getBaseUrl, SITE_INFO } from "@/lib/seo";
import "./globals.css";

const baseUrl = getBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${SITE_INFO.name} | ${SITE_INFO.tagline}`,
    template: "%s",
  },
  description:
    "DreamNest Wood crafts bespoke luxury interiors, modular kitchens, custom wardrobes, and turnkey residential spaces across Bhavnagar, Ahmedabad, Surat, Vadodara, Rajkot, and Gujarat.",
  verification: {
    google: "Ilq4YmWGM7mLpzlvpw11m5F5qxWvf5DsYOlLBbxwzUY",
  },
  icons: {
    icon: "/images/dreamnest-logo.png",
    shortcut: "/images/dreamnest-logo.png",
    apple: "/images/dreamnest-logo.png",
  },
  openGraph: {
    siteName: SITE_INFO.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["InteriorDesigner", "HomeAndConstructionBusiness"],
  "@id": `${baseUrl}/#organization`,
  name: SITE_INFO.name,
  legalName: SITE_INFO.legalName,
  url: baseUrl,
  logo: `${baseUrl}/images/dreamnest-logo.png`,
  image: `${baseUrl}/images/living%20room.png`,
  description:
    "Luxury interior design and turnkey home solutions studio in Gujarat specializing in 2D/3D design, modular kitchens, bespoke wardrobes, POP ceilings, lighting, and custom furniture.",
  foundingDate: SITE_INFO.foundingYear,
  email: SITE_INFO.email,
  telephone: SITE_INFO.phones,
  priceRange: "₹₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE_INFO.primaryCity,
    addressRegion: SITE_INFO.region,
    addressCountry: SITE_INFO.country,
  },
  areaServed: SITE_INFO.areasServed.map((city) => ({
    "@type": "City",
    name: city,
  })),
  contactPoint: SITE_INFO.phones.map((phone) => ({
    "@type": "ContactPoint",
    telephone: phone,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Gujarati", "Hindi"],
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "450",
    bestRating: "5",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${baseUrl}/#website`,
  name: SITE_INFO.name,
  url: baseUrl,
  publisher: {
    "@id": `${baseUrl}/#organization`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#F8F6F2] text-[#1A1A1A] font-sans selection:bg-[#C89B63]/20 selection:text-[#1A1A1A]">
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M99JNFMP"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        {children}
        <FloatingWhatsApp />
        <AiConcierge />
      </body>
    </html>
  );
}
