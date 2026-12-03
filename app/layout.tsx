import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kevin Safrisal Maulana | Industrial Automation & Full-Stack Engineer",
  description:
    "Portfolio of Kevin Safrisal Maulana, 2026 Automation Electrical Engineering graduate from ITS specializing in Industrial Automation, IoT Integration, Full-Stack Web Development, and IT Project Management / SDLC Workflows.",
  keywords: [
    "Kevin Safrisal Maulana",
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
  authors: [{ name: "Kevin Safrisal Maulana" }],
  openGraph: {
    title: "Kevin Safrisal Maulana | Industrial Automation & Web Engineer",
    description:
      "Bridging industrial automation with modern web engineering and enterprise SDLC governance. PLC programming meets responsive digital interfaces and data-driven systems.",
    type: "website",
  },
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
      </head>
      <body className="antialiased bg-animated">
        {children}
      </body>
    </html>
  );
}
