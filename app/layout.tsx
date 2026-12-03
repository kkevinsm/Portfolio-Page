import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./context/LanguageContext";

export const metadata: Metadata = {
  title: "Kevin Safrisal Maulana | Industrial Automation & Full-Stack Engineer",
  description:
    "Portfolio of Kevin Safrisal Maulana, Automation Engineering student at ITS specializing in PLC programming, SCADA systems, Machine Learning, and Full-Stack Web Development.",
  keywords: [
    "Kevin Safrisal Maulana",
    "PLC Programming",
    "Mitsubishi PLC",
    "SCADA",
    "Industrial Automation",
    "Laravel",
    "Machine Learning",
    "LSTM",
    "Node-RED",
    "ITS Surabaya",
  ],
  authors: [{ name: "Kevin Safrisal Maulana" }],
  openGraph: {
    title: "Kevin Safrisal Maulana | Industrial Automation & Web Engineer",
    description:
      "Bridging industrial automation with modern web engineering. PLC programming meets responsive digital interfaces and data-driven systems.",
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
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
