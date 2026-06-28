import type { Metadata } from "next";
import Providers from "@/components/Providers";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mohammed-hanii.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Mohammed Hanii — Machine Learning Engineer",
    template: "%s | Mohammed Hanii",
  },
  description:
    "Machine Learning Engineer specializing in heart disease classification, house price prediction, and full-stack web platforms — skilled in Python, Scikit-learn, Flask, Django, and Next.js.",
  keywords: [
    "Mohammed Hanii",
    "Machine Learning Engineer",
    "ML Engineer Portfolio",
    "Python Developer",
    "Django Developer",
    "Flask",
    "Scikit-learn",
    "Data Science",
    "Artificial Intelligence",
    "Heart Disease Classification",
    "House Price Prediction",
    "Full Stack Developer",
    "Next.js",
    "Egypt",
    "MNU",
  ],
  authors: [{ name: "Mohammed Hanii", url: siteUrl }],
  creator: "Mohammed Hanii",
  publisher: "Mohammed Hanii",

  /* ── Google Search Console verification ── */
  verification: {
    google: "d9vKzUnr9hw4aBSQcRN928rxo7mRcfuHVEDgqqMbtV8",
  },

  /* ── Canonical ── */
  alternates: {
    canonical: siteUrl,
  },

  /* ── Open Graph ── */
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mohammed Hanii — ML Engineer Portfolio",
    title: "Mohammed Hanii — Machine Learning Engineer",
    description:
      "Machine Learning Engineer specializing in intelligent systems, classification models, and full-stack web development. Explore my projects in ML, Django, and React.",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 800,
        alt: "Mohammed Hanii — Machine Learning Engineer",
        type: "image/jpeg",
      },
    ],
  },

  /* ── Twitter / X ── */
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Hanii — Machine Learning Engineer",
    description:
      "Machine Learning Engineer specializing in intelligent systems, classification models, and full-stack web development.",
    images: [{ url: "/profile.jpg", alt: "Mohammed Hanii — ML Engineer" }],
  },

  /* ── Robots ── */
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

  /* ── Icons ── */
  icons: {
    icon: "/profile.jpg",
    apple: "/profile.jpg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohammed Hanii",
  url: siteUrl,
  jobTitle: "Machine Learning Engineer",
  email: "mohamedhanii599@gmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "MNU — Management & Information Systems",
  },
  knowsAbout: [
    "Machine Learning",
    "Python",
    "Scikit-learn",
    "Flask",
    "Django",
    "Data Science",
    "Full Stack Development",
    "Next.js",
    "React",
  ],
  sameAs: [
    "https://github.com/Mohammed-hanii-coder",
    "https://eg.linkedin.com/in/mohammed-hanii-9124623aa",
    "https://www.instagram.com/ldoozzl",
  ],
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
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Caveat:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@100,200,300,400,500,600,700,800,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
