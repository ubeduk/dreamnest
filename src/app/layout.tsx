import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DreamNest Wood | Luxury Interior Design & Turnkey Home Solutions",
  description:
    "DreamNest Wood crafts bespoke luxury interiors, modular kitchens, custom wardrobes, and turnkey residential spaces across Gujarat, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#F8F6F2] text-[#1A1A1A] font-sans selection:bg-[#C89B63]/20 selection:text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
