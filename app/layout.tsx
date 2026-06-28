import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Providers from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohammed Hanii — Machine Learning Engineer",
  description:
    "Machine Learning Engineer crafting intelligent systems, scalable applications, and impactful digital experiences.",
  openGraph: {
    title: "Mohammed Hanii — ML Engineer & Full Stack Developer",
    description:
      "Machine Learning Engineer crafting intelligent systems, scalable applications, and impactful digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/*
          Cabinet Grotesk  → display headings (hero name, section titles)
          Inter            → body text, UI elements
          Caveat           → cursive accent lines
        */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Caveat:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Cabinet Grotesk via Fontshare CDN */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@100,200,300,400,500,600,700,800,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
