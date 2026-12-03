"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import TiltCard from "./TiltCard";

interface PortfolioItem {
  id: string;
  serial: string;
  editionLabel: string;
  title: string;
  subtitle?: string;
  url: string;
  href: string | null;
  type: string;
  category: string;
  primaryStack: string;
  delivery: string;
  year: string;
  description: string;
  tags: string[];
  accentColor: string;
  frontGradient: string;
  backGradient: string;
  spineGradient: string;
  screenshot: string | null;
  screenshotAlt: string;
  status: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "fl-safari",
    serial: "01",
    editionLabel: "1ST CLIENT PROJECT",
    title: "PT. Safari Karya Maju",
    url: "safarikaryamaju.id",
    href: "https://safarikaryamaju.id",
    type: "Company Profile",
    category: "Business Website",
    primaryStack: "Web / SEO",
    delivery: "BPJ Vendor",
    year: "2025",
    description:
      "Company profile website built for Safari Karya Maju, presenting their services, portfolio, and brand identity online.",
    tags: ["Company Profile", "Responsive", "SEO"],
    accentColor: "#7CE8FF",
    frontGradient:
      "linear-gradient(145deg, #f3d285 0%, #99b8f7 28%, #544cc9 68%, #6379d8 88%, #a9df9e 100%)",
    backGradient:
      "linear-gradient(215deg, #7485df 0%, #4b43b8 46%, #4c42b6 76%, #667bd8 100%)",
    spineGradient:
      "linear-gradient(180deg, rgba(226,245,255,0.68) 0%, rgba(162,155,245,0.52) 55%, rgba(186,232,148,0.65) 100%)",
    screenshot: "/images/freelance/skm.png",
    screenshotAlt: "Safarikaryamaju.id website screenshot",
    status: "Live",
  },
  {
    id: "fl-rekaruang",
    serial: "02",
    editionLabel: "2ND CLIENT PROJECT",
    title: "Reka Ruang",
    url: "rekaruang.space",
    href: "https://rekaruang.space",
    type: "Interior Platform",
    category: "Service Platform",
    primaryStack: "Next.js / UI",
    delivery: "BPJ Vendor",
    year: "2025",
    description:
      "Service platform for an interior design studio, featuring a portfolio gallery, service catalog, and client inquiry system.",
    tags: ["Interior Design", "Portfolio Gallery", "Service Catalog"],
    accentColor: "#F49B8B",
    frontGradient:
      "linear-gradient(145deg, #f5b699 0%, #d48fe6 32%, #5e44bd 70%, #4d67c7 88%, #8ce0db 100%)",
    backGradient:
      "linear-gradient(215deg, #986ed8 0%, #583eb5 48%, #4747a8 78%, #6e8ad8 100%)",
    spineGradient:
      "linear-gradient(180deg, rgba(255,220,208,0.68) 0%, rgba(190,152,245,0.5) 55%, rgba(154,230,242,0.62) 100%)",
    screenshot: "/images/freelance/rekaruang.png",
    screenshotAlt: "Rekaruang.space website screenshot",
    status: "Live",
  },
  {
    id: "fl-sharp",
    serial: "03",
    editionLabel: "3RD INDUSTRIAL APP",
    title: "Production Monitoring",
    subtitle: "(PT. Sharp Electronics Indonesia)",
    url: "realtime-mes-production-dashboard",
    href: "https://realtime-mes-production-dashboard-production.up.railway.app",
    type: "Industrial Dashboard",
    category: "MES Dashboard",
    primaryStack: "Node-RED / .NET",
    delivery: "22 PLCs + HMIs",
    year: "2026",
    description:
      "Centralized production monitoring dashboard for PT Sharp Electronics Indonesia's factory floor across 22 PLCs and HMIs.",
    tags: ["Node-RED", ".NET Framework", "Real-time", "PLC", "IIoT"],
    accentColor: "#F7C46C",
    frontGradient:
      "linear-gradient(145deg, #f7d688 0%, #e89b82 32%, #68429e 70%, #3d52a8 88%, #a6e38f 100%)",
    backGradient:
      "linear-gradient(215deg, #8e61b5 0%, #523b8f 48%, #3c4899 78%, #6482c9 100%)",
    spineGradient:
      "linear-gradient(180deg, rgba(255,235,186,0.7) 0%, rgba(212,148,186,0.5) 55%, rgba(176,232,150,0.62) 100%)",
    screenshot: "/images/freelance/sharp.png",
    screenshotAlt: "Sharp Electronics production monitoring dashboard screenshot",
    status: "Live",
  },
  {
    id: "fl-eraport",
    serial: "04",
    editionLabel: "4TH ACADEMIC APP",
    title: "E-Raport 2026",
    url: "e-raport-2026.vercel.app",
    href: "https://e-raport-2026.vercel.app",
    type: "Academic System",
    category: "Web Application",
    primaryStack: "Laravel / MySQL",
    delivery: "Live Demo",
    year: "2026",
    description:
      "Automated web-based report card management system designed to streamline student grading and academic performance tracking.",
    tags: ["Laravel", "Report Card", "Web App", "Academic"],
    accentColor: "#7CE8FF",
    frontGradient:
      "linear-gradient(145deg, #b8f2dc 0%, #7ec9f5 32%, #4754c4 70%, #614ec2 88%, #d4f08c 100%)",
    backGradient:
      "linear-gradient(215deg, #649be0 0%, #414fb8 48%, #4c42b0 78%, #70a6d4 100%)",
    spineGradient:
      "linear-gradient(180deg, rgba(206,248,238,0.7) 0%, rgba(140,185,245,0.5) 55%, rgba(205,238,142,0.64) 100%)",
    screenshot: "/images/freelance/eraport.png",
    screenshotAlt: "E-Raport 2026 academic dashboard screenshot",
    status: "Live",
  },
  {
    id: "fl-genmagang",
    serial: "05",
    editionLabel: "5TH AI PLATFORM",
    title: "GenMagang",
    url: "genmagang.web.id",
    href: "https://genmagang.web.id",
    type: "AI Agent Suite",
    category: "AI Web Platform",
    primaryStack: "TypeScript / AI",
    delivery: "GenMonev + Notulis",
    year: "2026",
    description:
      "All-in-one AI agent platform for MagangHub Kemnaker participants, automating daily Monev reports and corporate meeting minutes.",
    tags: ["TypeScript", "AI Agents", "GenMonev", "GenNotulis"],
    accentColor: "#A5A1F5",
    frontGradient:
      "linear-gradient(145deg, #e5c6ff 0%, #f5e299 30%, #5b52cf 70%, #4465c7 88%, #9ae8d8 100%)",
    backGradient:
      "linear-gradient(215deg, #7d6be0 0%, #4e44b8 48%, #3e52ab 78%, #6d9bd6 100%)",
    spineGradient:
      "linear-gradient(180deg, rgba(235,214,255,0.72) 0%, rgba(242,226,162,0.54) 55%, rgba(164,234,222,0.65) 100%)",
    screenshot: "/images/freelance/genmagang.png",
    screenshotAlt: "GenMagang AI agents suite landing page screenshot",
    status: "Live",
  },
  {
    id: "fl-ragmon",
    serial: "06",
    editionLabel: "6TH AI RAG AGENT",
    title: "RAGMON",
    url: "github.com/kkevinsm/ragmon-agent",
    href: "https://github.com/kkevinsm/ragmon-agent",
    type: "Multi-Format RAG",
    category: "AI Backend Agent",
    primaryStack: "FastAPI / Qdrant",
    delivery: "Inngest + OCR",
    year: "2026",
    description:
      "Production-ready multi-format RAG agent with Inngest orchestration, Qdrant hybrid search, BM25, and Tesseract OCR.",
    tags: ["FastAPI", "Inngest", "Qdrant", "LlamaIndex"],
    accentColor: "#F49B8B",
    frontGradient:
      "linear-gradient(145deg, #f5b3a2 0%, #a5a1f5 34%, #3d48b5 72%, #5944b5 88%, #cbe889 100%)",
    backGradient:
      "linear-gradient(215deg, #9174d6 0%, #4544ab 48%, #4d3da6 78%, #7794c4 100%)",
    spineGradient:
      "linear-gradient(180deg, rgba(252,206,194,0.72) 0%, rgba(176,170,248,0.52) 55%, rgba(206,236,144,0.64) 100%)",
    screenshot: null,
    screenshotAlt: "RAGMON preview coming soon",
    status: "Open Source",
  },
  {
    id: "fl-evote",
    serial: "07",
    editionLabel: "7TH WEB PLATFORM",
    title: "Organization E-Vote",
    url: "Organization E-Voting",
    href: null,
    type: "Voting Platform",
    category: "Web Application",
    primaryStack: "Laravel / React",
    delivery: "Real-time Tally",
    year: "2025",
    description:
      "Customizable online e-voting platform for organization elections with real-time vote counting and ballot verification.",
    tags: ["Laravel", "React", "E-Voting", "Real-time"],
    accentColor: "#CBEF6C",
    frontGradient:
      "linear-gradient(145deg, #d7f28a 0%, #7ad8cb 32%, #4d50bd 70%, #6b49ba 88%, #f2b499 100%)",
    backGradient:
      "linear-gradient(215deg, #6aa8b8 0%, #494bb0 48%, #5a42ad 78%, #84a89e 100%)",
    spineGradient:
      "linear-gradient(180deg, rgba(224,248,176,0.7) 0%, rgba(145,204,224,0.52) 55%, rgba(242,188,162,0.62) 100%)",
    screenshot: null,
    screenshotAlt: "Organization E-Vote platform preview",
    status: "Live",
  },
];

// Duplicated items for 3-set infinite horizontal loop
const displayItems = [
  ...portfolioItems.map((item, idx) => ({ ...item, uniqueKey: `set0-${item.id}-${idx}` })),
  ...portfolioItems.map((item, idx) => ({ ...item, uniqueKey: `set1-${item.id}-${idx}` })),
  ...portfolioItems.map((item, idx) => ({ ...item, uniqueKey: `set2-${item.id}-${idx}` })),
];

const sparklePatternBg = `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.32'%3E%3Ccircle cx='18' cy='24' r='1'/%3E%3Ccircle cx='46' cy='14' r='0.8'/%3E%3Ccircle cx='82' cy='30' r='1.1'/%3E%3Ccircle cx='104' cy='16' r='0.7'/%3E%3Ccircle cx='28' cy='62' r='0.9'/%3E%3Ccircle cx='66' cy='54' r='1.2'/%3E%3Ccircle cx='96' cy='72' r='0.8'/%3E%3Ccircle cx='16' cy='98' r='1'/%3E%3Ccircle cx='52' cy='88' r='0.7'/%3E%3Ccircle cx='84' cy='106' r='1.1'/%3E%3Cpath d='M62 28l1.2 3.8L67 33l-3.8 1.2L62 38l-1.2-3.8L57 33l3.8-1.2z' fill-opacity='0.45'/%3E%3Cpath d='M24 82l0.9 2.6 2.6 0.9-2.6 0.9-0.9 2.6-0.9-2.6-2.6-0.9 2.6-0.9z' fill-opacity='0.38'/%3E%3C/g%3E%3C/svg%3E")`;

function ChromeSparkle({
  size = 28,
  style,
}: {
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      style={{
        pointerEvents: "none",
        filter: "drop-shadow(0 2px 6px rgba(10, 14, 40, 0.55))",
        ...style,
      }}
    >
      <path
        d="M16 1L18.6 13.4L31 16L18.6 18.6L16 31L13.4 18.6L1 16L13.4 13.4L16 1Z"
        fill="url(#chromeSparkleFill)"
        stroke="#162148"
        strokeWidth="0.9"
      />
      <defs>
        <linearGradient id="chromeSparkleFill" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#7CE8FF" />
          <stop offset="72%" stopColor="#F5B488" />
          <stop offset="100%" stopColor="#D6F48A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function TradingCard({ item }: { item: PortfolioItem }) {
  const [flipped, setFlipped] = useState(false);

  const toggleFlip = () => setFlipped((prev) => !prev);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  return (
    <TiltCard
      maxTilt={6}
      showGlare={false}
      holographic={false}
      style={{
        height: "100%",
        minHeight: "396px",
        borderRadius: flipped
          ? "1.1rem 2.85rem 1.1rem 1.1rem"
          : "2.85rem 1.1rem 1.1rem 1.1rem",
      }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${item.title} trading card. Press Enter or click to flip to ${flipped ? "front" : "back"} side.`}
        onClick={toggleFlip}
        onKeyDown={handleKeyDown}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          minHeight: "396px",
          perspective: "1200px",
          cursor: "pointer",
          WebkitTapHighlightColor: "transparent",
        }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.85 }}
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            minHeight: "396px",
            transformStyle: "preserve-3d",
            WebkitTransformStyle: "preserve-3d",
          }}
        >
          {/* ═══════════════ FRONT FACE ═══════════════ */}
          <div
            aria-hidden={flipped}
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(0deg) translateZ(1px)",
              opacity: flipped ? 0 : 1,
              zIndex: flipped ? 0 : 2,
              pointerEvents: flipped ? "none" : "auto",
              transition: "opacity 0.18s ease",
              borderRadius: "2.85rem 1.1rem 1.1rem 1.1rem",
              background: item.frontGradient,
              boxShadow:
                "0 22px 44px -16px rgba(0, 0, 0, 0.82), inset 0 1px 0 rgba(255, 255, 255, 0.45)",
              border: "1px solid rgba(255, 255, 255, 0.28)",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "1fr 34px",
            }}
          >
            {/* Glitter micro-starfield texture */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: sparklePatternBg,
                backgroundSize: "120px 120px",
                pointerEvents: "none",
              }}
            />

            {/* Main Front Column */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                padding: "1rem 0.85rem 1rem 1rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minWidth: 0,
              }}
            >
              {/* Rounded Rectangle Screenshot Frame */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 10",
                  margin: "0 0 0.65rem",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "2rem 0.7rem 0.7rem 0.7rem",
                    overflow: "hidden",
                    border: "2px solid rgba(255, 255, 255, 0.72)",
                    boxShadow: "0 12px 24px rgba(15, 16, 48, 0.4)",
                    background: "rgba(18, 18, 28, 0.82)",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.screenshot ? (
                    <Image
                      src={item.screenshot}
                      alt={item.screenshotAlt}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 45vw, 24vw"
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <div style={{ textAlign: "center", padding: "0.75rem" }}>
                      <div
                        className="font-display"
                        style={{
                          fontSize: "1.8rem",
                          fontWeight: 800,
                          color: item.accentColor,
                          lineHeight: 1,
                        }}
                      >
                        #{item.serial}
                      </div>
                      <div
                        className="font-condensed"
                        style={{
                          marginTop: 4,
                          color: "rgba(255, 255, 255, 0.85)",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {item.type}
                      </div>
                    </div>
                  )}
                </div>

                {/* Chrome 4-Point Sparkles */}
                <ChromeSparkle
                  size={22}
                  style={{ position: "absolute", top: -8, right: -8, zIndex: 3 }}
                />
                <ChromeSparkle
                  size={16}
                  style={{ position: "absolute", bottom: -6, left: -6, zIndex: 3 }}
                />
              </div>

              {/* Bold Condensed Title */}
              <div>
                <h3
                  className="font-condensed"
                  style={{
                    color: "#FFFFFF",
                    fontWeight: 800,
                    fontSize: "1.55rem",
                    lineHeight: 1.02,
                    letterSpacing: "-0.01em",
                    textShadow: "0 2px 12px rgba(18, 18, 48, 0.35)",
                  }}
                >
                  {item.title}
                </h3>

                {item.subtitle && (
                  <p
                    style={{
                      color: "rgba(255, 255, 255, 0.88)",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      lineHeight: 1.2,
                      marginTop: "0.25rem",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {item.subtitle}
                  </p>
                )}

                {/* Thin White Divider */}
                <div
                  style={{
                    height: 1,
                    background: "rgba(255, 255, 255, 0.52)",
                    marginTop: item.subtitle ? "0.5rem" : "0.7rem",
                    marginBottom: "0.65rem",
                  }}
                />

                {/* 2-Column Bottom Metrics */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "0.5rem",
                  }}
                >
                  <div>
                    <div
                      className="font-display"
                      style={{
                        color: "rgba(255, 255, 255, 0.85)",
                        fontSize: "0.54rem",
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                      }}
                    >
                      STATUS
                    </div>
                    <div
                      className="font-condensed"
                      style={{
                        color: "#FFFFFF",
                        fontSize: "1.18rem",
                        fontWeight: 800,
                        lineHeight: 1.1,
                        marginTop: 2,
                      }}
                    >
                      {item.status}
                    </div>
                  </div>

                  <div>
                    <div
                      className="font-display"
                      style={{
                        color: "rgba(255, 255, 255, 0.85)",
                        fontSize: "0.54rem",
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                      }}
                    >
                      EDITION #
                    </div>
                    <div
                      className="font-condensed"
                      style={{
                        color: "#FFFFFF",
                        fontSize: "1.18rem",
                        fontWeight: 800,
                        lineHeight: 1.1,
                        marginTop: 2,
                      }}
                    >
                      {item.year}·{item.serial}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Bar: Flip Cue + Clickable Live Link Icon */}
                <div
                  style={{
                    marginTop: "0.75rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.4rem",
                  }}
                >
                  <span
                    className="font-condensed"
                    style={{
                      color: "rgba(255, 255, 255, 0.88)",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Tap for specs →
                  </span>

                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Visit ${item.title} (${item.url})`}
                      title={`Open ${item.url}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        padding: "6px 12px",
                        minHeight: 38,
                        borderRadius: 9999,
                        background: "rgba(17, 17, 24, 0.72)",
                        border: "1px solid rgba(255, 255, 255, 0.45)",
                        color: "#FFFFFF",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        textDecoration: "none",
                      }}
                    >
                      <span>Visit</span>
                      <svg
                        aria-hidden="true"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right Vertical Foil Spine */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                background: item.spineGradient,
                borderLeft: "1px solid rgba(255, 255, 255, 0.32)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.9rem 0",
                userSelect: "none",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                <span
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: "#121216",
                    color: "#CBEF6C",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.56rem",
                    fontWeight: 800,
                  }}
                >
                  K
                </span>
                <span
                  className="font-condensed"
                  style={{
                    writingMode: "vertical-rl",
                    textOrientation: "mixed",
                    color: "#111116",
                    fontSize: "0.9rem",
                    fontWeight: 800,
                    letterSpacing: "0.03em",
                  }}
                >
                  2026PORTFOLIO
                </span>
              </div>

              <span
                className="font-condensed"
                style={{
                  writingMode: "vertical-rl",
                  textOrientation: "mixed",
                  color: "rgba(17, 17, 22, 0.85)",
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",
                }}
              >
                {item.editionLabel}
              </span>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                <span style={{ width: 1, height: 14, background: "rgba(17, 17, 22, 0.35)" }} />
                <span
                  className="font-condensed"
                  style={{
                    writingMode: "vertical-rl",
                    color: "#111116",
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    letterSpacing: "0.05em",
                  }}
                >
                  #{item.serial}
                </span>
              </div>
            </div>
          </div>

          {/* ═══════════════ BACK FACE (FLIPPED 180°) ═══════════════ */}
          <div
            aria-hidden={!flipped}
            style={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg) translateZ(1px)",
              opacity: flipped ? 1 : 0,
              zIndex: flipped ? 2 : 0,
              pointerEvents: flipped ? "auto" : "none",
              transition: "opacity 0.18s ease",
              borderRadius: "1.1rem 2.85rem 1.1rem 1.1rem",
              background: item.backGradient,
              boxShadow:
                "0 22px 44px -16px rgba(0, 0, 0, 0.82), inset 0 1px 0 rgba(255, 255, 255, 0.38)",
              border: "1px solid rgba(255, 255, 255, 0.28)",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "34px 1fr",
            }}
          >
            {/* Glitter micro-starfield texture */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: sparklePatternBg,
                backgroundSize: "120px 120px",
                pointerEvents: "none",
              }}
            />

            {/* Left Vertical Foil Spine (Mirrored Back) */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                background: item.spineGradient,
                borderRight: "1px solid rgba(255, 255, 255, 0.3)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.9rem 0",
                userSelect: "none",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                <span
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: "#121216",
                    color: "#CBEF6C",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.56rem",
                    fontWeight: 800,
                  }}
                >
                  K
                </span>
                <span
                  className="font-condensed"
                  style={{
                    writingMode: "vertical-rl",
                    textOrientation: "mixed",
                    color: "#111116",
                    fontSize: "0.9rem",
                    fontWeight: 800,
                    letterSpacing: "0.03em",
                  }}
                >
                  2026PORTFOLIO
                </span>
              </div>

              <ChromeSparkle size={16} />

              <span
                className="font-condensed"
                style={{
                  writingMode: "vertical-rl",
                  textOrientation: "mixed",
                  color: "rgba(17, 17, 22, 0.85)",
                  fontSize: "0.6rem",
                  fontWeight: 700,
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",
                }}
              >
                {item.editionLabel}
              </span>

              <span
                className="font-condensed"
                style={{
                  writingMode: "vertical-rl",
                  color: "#111116",
                  fontSize: "0.7rem",
                  fontWeight: 800,
                  letterSpacing: "0.05em",
                }}
              >
                #{item.serial}
              </span>
            </div>

            {/* Main Back Column — 2x2 Stats + Description + Bottom Icon Link */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                padding: "0.85rem 0.85rem 0.8rem 0.8rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minWidth: 0,
              }}
            >
              <div>
                <h3
                  className="font-condensed"
                  style={{
                    color: "#FFFFFF",
                    fontWeight: 800,
                    fontSize: "1.2rem",
                    lineHeight: 1.08,
                    paddingRight: "0.65rem",
                  }}
                >
                  {item.title}
                </h3>

                {item.subtitle && (
                  <p
                    style={{
                      color: "rgba(255, 255, 255, 0.84)",
                      fontSize: "0.64rem",
                      fontWeight: 600,
                      lineHeight: 1.2,
                      marginTop: "0.15rem",
                    }}
                  >
                    {item.subtitle}
                  </p>
                )}

                {/* Thin Divider */}
                <div
                  style={{
                    height: 1,
                    background: "rgba(255, 255, 255, 0.45)",
                    marginTop: "0.45rem",
                    marginBottom: "0.5rem",
                  }}
                />

                {/* 2x2 Spec Grid */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "0.4rem 0.4rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <div>
                    <div
                      className="font-display"
                      style={{ color: "rgba(255,255,255,0.78)", fontSize: "0.46rem", fontWeight: 800, letterSpacing: "0.05em", textTransform: "uppercase" }}
                    >
                      TYPE
                    </div>
                    <div className="font-condensed" style={{ color: "#FFFFFF", fontSize: "0.82rem", fontWeight: 700, lineHeight: 1.18, marginTop: 1 }}>
                      {item.type}
                    </div>
                  </div>
                  <div>
                    <div
                      className="font-display"
                      style={{ color: "rgba(255,255,255,0.78)", fontSize: "0.46rem", fontWeight: 800, letterSpacing: "0.05em", textTransform: "uppercase" }}
                    >
                      STACK
                    </div>
                    <div className="font-condensed" style={{ color: "#FFFFFF", fontSize: "0.82rem", fontWeight: 700, lineHeight: 1.18, marginTop: 1 }}>
                      {item.primaryStack}
                    </div>
                  </div>
                  <div>
                    <div
                      className="font-display"
                      style={{ color: "rgba(255,255,255,0.78)", fontSize: "0.46rem", fontWeight: 800, letterSpacing: "0.05em", textTransform: "uppercase" }}
                    >
                      DELIVERY
                    </div>
                    <div className="font-condensed" style={{ color: "#FFFFFF", fontSize: "0.82rem", fontWeight: 700, lineHeight: 1.18, marginTop: 1 }}>
                      {item.delivery}
                    </div>
                  </div>
                  <div>
                    <div
                      className="font-display"
                      style={{ color: "rgba(255,255,255,0.78)", fontSize: "0.46rem", fontWeight: 800, letterSpacing: "0.05em", textTransform: "uppercase" }}
                    >
                      YEAR
                    </div>
                    <div className="font-condensed" style={{ color: "#FFFFFF", fontSize: "0.82rem", fontWeight: 700, lineHeight: 1.18, marginTop: 1 }}>
                      {item.year}
                    </div>
                  </div>
                </div>

                {/* Short Description */}
                <p
                  style={{
                    color: "rgba(255, 255, 255, 0.9)",
                    fontSize: "0.69rem",
                    lineHeight: 1.42,
                    marginBottom: "0.45rem",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {item.description}
                </p>

                {/* Tech Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem" }}>
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: "rgba(17, 17, 26, 0.38)",
                        border: "1px solid rgba(255, 255, 255, 0.28)",
                        color: "#FFFFFF",
                        fontSize: "0.58rem",
                        padding: "2px 7px",
                        borderRadius: 9999,
                        fontWeight: 500,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Feature Strip (Thumbnail + Compact Icon Link) */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.55rem",
                  paddingTop: "0.55rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.25)",
                  marginTop: "0.45rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", minWidth: 0 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "0.45rem",
                      overflow: "hidden",
                      border: "1px solid rgba(255, 255, 255, 0.4)",
                      background: "rgba(18, 18, 28, 0.7)",
                      position: "relative",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {item.screenshot ? (
                      <Image
                        src={item.screenshot}
                        alt={item.screenshotAlt}
                        fill
                        sizes="32px"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <span className="font-condensed" style={{ color: "#FFFFFF", fontWeight: 800, fontSize: "0.72rem" }}>
                        #{item.serial}
                      </span>
                    )}
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div
                      className="font-display"
                      style={{
                        color: "rgba(255, 255, 255, 0.75)",
                        fontSize: "0.48rem",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.href ? "LIVE LINK" : "DEPLOYMENT"}
                    </div>
                    <div style={{ color: "#FFFFFF", fontSize: "0.72rem", fontWeight: 700 }}>
                      {item.href ? item.status : "Internal"}
                    </div>
                  </div>
                </div>

                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open ${item.title} (${item.url})`}
                    title={`Open ${item.url}`}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: "rgba(17, 17, 24, 0.72)",
                      border: "1px solid rgba(255, 255, 255, 0.45)",
                      color: "#FFFFFF",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      textDecoration: "none",
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </TiltCard>
  );
}

export default function FreelanceSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const firstCard = container.querySelector<HTMLElement>(".portfolio-carousel-item");
      if (firstCard) {
        const cardWidth = firstCard.offsetWidth + 16;
        const setWidth = portfolioItems.length * cardWidth;
        container.style.scrollSnapType = "none";
        container.scrollLeft = setWidth;
        setTimeout(() => {
          if (container) container.style.scrollSnapType = "x mandatory";
        }, 60);
      }
    }
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current || isAnimatingRef.current) return;
    const container = scrollRef.current;
    const firstCard = container.querySelector<HTMLElement>(".portfolio-carousel-item");
    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth + 16;
    const setWidth = portfolioItems.length * cardWidth;
    const currentScroll = container.scrollLeft;

    const targetScroll =
      direction === "right" ? currentScroll + cardWidth : currentScroll - cardWidth;

    isAnimatingRef.current = true;
    const startScroll = currentScroll;
    const distance = targetScroll - startScroll;
    const duration = 520;
    const startTime = performance.now();

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    container.style.scrollSnapType = "none";

    const animateStep = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = easeOutQuart(progress);

      container.scrollLeft = startScroll + distance * ease;

      if (progress < 1) {
        requestAnimationFrame(animateStep);
      } else {
        if (container.scrollLeft >= setWidth * 2 - 15) {
          container.scrollLeft = container.scrollLeft - setWidth;
        } else if (container.scrollLeft < setWidth - 15) {
          container.scrollLeft = container.scrollLeft + setWidth;
        }

        container.style.scrollSnapType = "x mandatory";
        isAnimatingRef.current = false;
      }
    };

    requestAnimationFrame(animateStep);
  };

  return (
    <section
      id="freelance"
      className="bg-freelance section-pad"
      style={{ position: "relative" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.14), transparent)",
        }}
      />

      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "3rem" }}
        >
          <span
            className="font-condensed"
            style={{
              display: "inline-block",
              color: "rgba(245, 245, 247, 0.55)",
              fontSize: "0.82rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: "0.6rem",
            }}
          >
            Collectible Editions · Tap Any Card To Flip
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1.5rem",
            }}
          >
            <div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(2rem, 4vw, 2.75rem)",
                  fontWeight: 800,
                  color: "#F5F5F7",
                  lineHeight: 1.12,
                }}
              >
                Web <span style={{ color: "rgba(245, 245, 247, 0.55)" }}>Development</span> Portfolio
              </h2>
              <p style={{ color: "rgba(245, 245, 247, 0.65)", fontSize: "0.92rem", marginTop: "0.6rem" }}>
                Client websites and custom web applications delivered under Bangun Program Jaya.
              </p>
            </div>

            {/* Right Controls + BPJ Vendor Badge */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06, borderColor: "rgba(255,255,255,0.55)", backgroundColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => scroll("left")}
                  aria-label="Scroll projects left"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "#F5F5F7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    fontSize: "1.1rem",
                  }}
                >
                  ←
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06, borderColor: "rgba(255,255,255,0.55)", backgroundColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => scroll("right")}
                  aria-label="Scroll projects right"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "#F5F5F7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    fontSize: "1.1rem",
                  }}
                >
                  →
                </motion.button>
              </div>

              {/* BPJ Vendor Badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.85rem",
                  background: "#151519",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  borderRadius: "1rem",
                  padding: "0.6rem 1.1rem",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "0.55rem",
                    overflow: "hidden",
                    flexShrink: 0,
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                  }}
                >
                  <Image
                    src="/bpj_logo.png"
                    alt="Bangun Program Jaya"
                    width={36}
                    height={36}
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  />
                </div>
                <div>
                  <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.84rem", lineHeight: 1.2 }}>
                    Bangun Program Jaya
                  </div>
                  <div
                    className="font-condensed"
                    style={{
                      color: "rgba(245, 245, 247, 0.56)",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      marginTop: 2,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Web Development Vendor
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scrollable Horizontal Collectible Foil Carousel */}
        <div
          ref={scrollRef}
          className="portfolio-carousel"
          style={{
            display: "flex",
            gap: "1rem",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            paddingTop: "1.75rem",
            paddingBottom: "2rem",
            paddingLeft: "0.5rem",
            paddingRight: "0.5rem",
            marginTop: "-1.25rem",
            marginBottom: "-0.5rem",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {displayItems.map((item, idx) => (
            <motion.div
              key={item.uniqueKey}
              id={item.id}
              initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: (idx % portfolioItems.length) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              style={{
                scrollSnapAlign: "start",
                flex: "0 0 100%",
                maxWidth: "100%",
                display: "flex",
                flexDirection: "column",
              }}
              className="portfolio-carousel-item"
            >
              <TradingCard item={item} />
            </motion.div>
          ))}
        </div>

        {/* CTA Footer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{ marginTop: "2.25rem", textAlign: "center" }}
        >
          <p style={{ color: "rgba(245, 245, 247, 0.65)", fontSize: "0.86rem" }}>
            Need a website or custom platform?{" "}
            <a
              href="#contact"
              style={{
                color: "#F5F5F7",
                fontWeight: 600,
                textDecoration: "none",
                borderBottom: "1px solid rgba(255, 255, 255, 0.42)",
                paddingBottom: 1,
              }}
            >
              Start a conversation
            </a>
            , available for new freelance projects.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
