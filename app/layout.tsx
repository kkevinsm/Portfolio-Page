import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://kevinsafrisal.web.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kevin Safrisal Maulana | Industrial Automation & Full-Stack Engineer",
  description:
    "Portfolio of Kevin Safrisal Maulana, 2026 Automation Electrical Engineering graduate from ITS specializing in Industrial Automation, IoT Integration, Full-Stack Web Development, and IT Project Management / SDLC Workflows.",
  keywords: [
    "Kevin Safrisal Maulana",
    "Kevin Safrisal",
    "kevinsafrisal",
    "Portfolio Kevin Safrisal",
    "PLC Programming",
    "Mitsubishi PLC",
    "SCADA",
    "Industrial Automation",
    "IT Project Management",
    "SDLC Governance",
    "Laravel",
    "Next.js",
    "Cloudflare Workers",
    "Machine Learning",
    "LSTM",
    "Node-RED",
    "ITS Surabaya",
  ],
  authors: [{ name: "Kevin Safrisal Maulana", url: SITE_URL }],
  creator: "Kevin Safrisal Maulana",
  alternates: {
    canonical: "/",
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
  openGraph: {
    title: "Kevin Safrisal Maulana | Industrial Automation & Web Engineer",
    description:
      "Bridging industrial automation with modern web engineering and enterprise SDLC governance. PLC programming meets responsive digital interfaces and data-driven systems.",
    url: SITE_URL,
    siteName: "Kevin Safrisal Maulana",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/og-hero.png",
        width: 1280,
        height: 672,
        alt: "Kevin Safrisal Maulana — Portfolio Hero Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin Safrisal Maulana | Industrial Automation & Web Engineer",
    description:
      "Bridging industrial automation with modern web engineering and enterprise SDLC governance.",
    images: ["/images/og-hero.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Kevin Safrisal Maulana",
      description:
        "Portfolio of Kevin Safrisal Maulana — Industrial Automation, Full-Stack Web Engineering, and IT Project Management.",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Kevin Safrisal Maulana",
      url: SITE_URL,
      image: `${SITE_URL}/images/cards/kevin_sr.jpg`,
      jobTitle: "Industrial Automation & Full-Stack Web Engineer",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Institut Teknologi Sepuluh Nopember",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta",
        addressCountry: "ID",
      },
      sameAs: [
        "https://github.com/kkevinsm",
        "https://www.linkedin.com/in/kevinsafrisal/",
      ],
    },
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-animated">
        {children}
      </body>
    </html>
  );
}
