import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "DreamNest Wood | Luxury Interior Design & Turnkey Home Solutions",
  description:
    "DreamNest Wood crafts bespoke luxury interiors, modular kitchens, custom wardrobes, and turnkey residential spaces across Gujarat, India.",
  verification: {
    google: "Ilq4YmWGM7mLpzlvpw11m5F5qxWvf5DsYOlLBbxwzUY",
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
      </body>
    </html>
  );
}
