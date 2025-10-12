import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KALEO - Webflow HTML website template",
  description:
    "A modern Webflow template inspired by ranch living — featuring smooth GSAP/IX-style interactions.",
  openGraph: {
    title: "KALEO - Webflow HTML website template",
    description:
      "A modern Webflow template inspired by ranch living — featuring smooth GSAP/IX-style interactions.",
    images: [
      {
        url: "https://cdn.prod.website-files.com/685077c466f113761c6d796b/686d90e639c295cfb687c0a0_Open%20Graph.avif",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KALEO - Webflow HTML website template",
    description:
      "A modern Webflow template inspired by ranch living — featuring smooth GSAP/IX-style interactions.",
    images: [
      "https://cdn.prod.website-files.com/685077c466f113761c6d796b/686d90e639c295cfb687c0a0_Open%20Graph.avif",
    ],
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background text-foreground">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
