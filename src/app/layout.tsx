import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Riyansh Choudhary — Systems Architect",
  description:
    "Engineering the Intelligence Layer of 2026. Production-grade systems architect specializing in AI integration, autonomous engines, and high-performance interactive experiences.",
  keywords: ["systems architect", "AI", "Next.js", "portfolio", "Riyansh Choudhary"],
  authors: [{ name: "Riyansh Choudhary" }],
  openGraph: {
    title: "Riyansh Choudhary — Systems Architect",
    description: "Engineering the Intelligence Layer of 2026.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
