import type { Metadata } from "next";
import PortfolioClient from "@/components/PortfolioClient";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, getBaseUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio | Completed Luxury Interiors in Gujarat",
  description:
    "Browse completed luxury living rooms, modular kitchens, master bedrooms, wardrobes, and villa interiors across Bhavnagar, Ahmedabad, Surat, Vadodara, Rajkot, and Gandhinagar.",
  path: "/portfolio",
  keywords: [
    "interior design portfolio Gujarat",
    "luxury living room Bhavnagar",
    "modular kitchen Ahmedabad",
    "turnkey villa interior Surat",
  ],
  ogImage: "/images/living room.png",
});

export default function PortfolioPage() {
  const baseUrl = getBaseUrl();
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "DreamNest Wood Interior Design Portfolio",
    url: `${baseUrl}/portfolio`,
    description:
      "Curated residential and villa interior projects delivered by DreamNest Wood across Gujarat.",
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
  ]);

  return (
    <>
      <JsonLd data={[collectionSchema, breadcrumbSchema]} />
      <PortfolioClient />
    </>
  );
}
