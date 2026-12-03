import type { Metadata } from "next";

export function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://dreamnestwood.com";
}

export const SITE_INFO = {
  name: "DreamNest Wood",
  legalName: "DreamNest Wood Interior Studio",
  tagline: "Luxury Interior Design & Turnkey Home Solutions",
  foundingYear: "2015",
  email: "info@dreamnestwood.com",
  phones: ["+91 9537272095", "+91 9979909315"],
  primaryCity: "Bhavnagar",
  region: "Gujarat",
  country: "IN",
  areasServed: [
    "Bhavnagar",
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Gandhinagar",
    "Gujarat",
  ],
  defaultOgImage: "/images/living room.png",
};

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
};

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = SITE_INFO.defaultOgImage,
}: PageSeoOptions): Metadata {
  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords: [
      "DreamNest Wood",
      "luxury interior designer Gujarat",
      "interior design Bhavnagar",
      "interior design Ahmedabad",
      "modular kitchen Gujarat",
      "turnkey home interiors",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_INFO.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_INFO.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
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
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  const baseUrl = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export const HOME_FAQS = [
  {
    question: "Which cities in Gujarat does DreamNest Wood serve?",
    answer:
      "DreamNest Wood is based in Bhavnagar, Gujarat and delivers turnkey residential and commercial interior projects across Bhavnagar, Ahmedabad, Surat, Vadodara, Rajkot, and Gandhinagar.",
  },
  {
    question:
      "How long does DreamNest Wood take to complete a home interior project?",
    answer:
      "Turnkey apartment and villa interiors are typically completed in 45 days from design sign-off, backed by factory CNC fabrication and dedicated on-site supervision.",
  },
  {
    question: "What materials and warranty does DreamNest Wood provide?",
    answer:
      "We build with BWP marine-grade plywood, HDHMR boards, and German soft-close hardware, backed by a 10-year structural warranty and transparent itemized BOQ pricing.",
  },
  {
    question: "Do you provide a free 2D layout and estimate before starting?",
    answer:
      "Yes. Share your floor plan on our Contact page or via WhatsApp (+91 9537272095 / +91 9979909315) to receive a complimentary 2D space plan and itemized BOQ estimate.",
  },
];
