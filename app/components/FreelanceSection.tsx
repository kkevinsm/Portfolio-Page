"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useEffect, useState, useId } from "react";
import TiltCard from "./TiltCard";
import { useCanHover } from "../hooks/useCanHover";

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
  {
    id: "fl-catering",
    serial: "08",
    editionLabel: "8TH WEB PLATFORM",
    title: "Catering Order App",
    url: "github.com/kkevinsm/catering-order-app",
    href: "https://github.com/kkevinsm/catering-order-app",
    type: "Order Management",
    category: "Web Application",
    primaryStack: "Express / Supabase",
    delivery: "SSE + Excel Export",
    year: "2026",
    description:
      "Catering Order Management System with decoupled Express REST API, real-time SSE quota sync, and automated Excel kitchen recaps.",
    tags: ["Express", "Supabase", "SSE", "ExcelJS"],
    accentColor: "#F7C46C",
    frontGradient:
      "linear-gradient(145deg, #f7d08a 0%, #ea9364 32%, #5c46b8 70%, #3e54ad 88%, #9ee6c8 100%)",
    backGradient:
      "linear-gradient(215deg, #c97d5a 0%, #563eb3 48%, #3c4da3 78%, #6d9c98 100%)",
    spineGradient:
      "linear-gradient(180deg, rgba(255,228,176,0.72) 0%, rgba(235,168,132,0.52) 55%, rgba(164,232,202,0.64) 100%)",
    screenshot: "/images/freelance/catering-order-app.png",
    screenshotAlt: "Catering Order App (Pesan Masakan Tante) website screenshot",
    status: "Live",
  },
];

// Duplicated items for 3-set infinite horizontal loop
const displayItems = [
  ...portfolioItems.map((item, idx) => ({ ...item, uniqueKey: `set0-${item.id}-${idx}` })),
  ...portfolioItems.map((item, idx) => ({ ...item, uniqueKey: `set1-${item.id}-${idx}` })),
  ...portfolioItems.map((item, idx) => ({ ...item, uniqueKey: `set2-${item.id}-${idx}` })),
];

const sparklePatternBg = `url("data:image/svg+xml,%3Csvg width='240' height='240' viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff'%3E%3Ccircle cx='44' cy='52' r='0.7' fill-opacity='0.3'/%3E%3Ccircle cx='186' cy='68' r='0.8' fill-opacity='0.34'/%3E%3Ccircle cx='96' cy='168' r='0.65' fill-opacity='0.28'/%3E%3Ccircle cx='204' cy='198' r='0.75' fill-opacity='0.32'/%3E%3Cpath d='M138 104l0.8 2.4 2.4 0.8-2.4 0.8-0.8 2.4-0.8-2.4-2.4-0.8 2.4-0.8z' fill-opacity='0.38'/%3E%3C/g%3E%3C/svg%3E")`;

const goldGlitterSweepBg = `url("data:image/svg+xml,%3Csvg width='150' height='150' viewBox='0 0 150 150' xmlns='http://www.w3.org/2000/svg'%3E%3Cg%3E%3Ccircle cx='14' cy='22' r='0.7' fill='%23FFE27A' fill-opacity='0.9'/%3E%3Ccircle cx='38' cy='12' r='0.5' fill='%23FFF2B2' fill-opacity='0.8'/%3E%3Ccircle cx='62' cy='34' r='0.8' fill='%23FFD147' fill-opacity='0.88'/%3E%3Ccircle cx='88' cy='18' r='0.55' fill='%23FFE27A' fill-opacity='0.75'/%3E%3Ccircle cx='118' cy='28' r='0.75' fill='%23FFF2B2' fill-opacity='0.9'/%3E%3Ccircle cx='140' cy='14' r='0.5' fill='%23FFD147' fill-opacity='0.75'/%3E%3Ccircle cx='24' cy='56' r='0.6' fill='%23FFF2B2' fill-opacity='0.85'/%3E%3Ccircle cx='50' cy='68' r='0.85' fill='%23FFE27A' fill-opacity='0.92'/%3E%3Ccircle cx='78' cy='52' r='0.5' fill='%23FFD147' fill-opacity='0.8'/%3E%3Ccircle cx='104' cy='64' r='0.7' fill='%23FFF2B2' fill-opacity='0.88'/%3E%3Ccircle cx='134' cy='58' r='0.6' fill='%23FFE27A' fill-opacity='0.82'/%3E%3Ccircle cx='16' cy='96' r='0.75' fill='%23FFD147' fill-opacity='0.88'/%3E%3Ccircle cx='44' cy='108' r='0.55' fill='%23FFE27A' fill-opacity='0.78'/%3E%3Ccircle cx='70' cy='92' r='0.8' fill='%23FFF2B2' fill-opacity='0.92'/%3E%3Ccircle cx='98' cy='104' r='0.5' fill='%23FFD147' fill-opacity='0.8'/%3E%3Ccircle cx='128' cy='94' r='0.7' fill='%23FFE27A' fill-opacity='0.86'/%3E%3Ccircle cx='28' cy='134' r='0.65' fill='%23FFF2B2' fill-opacity='0.85'/%3E%3Ccircle cx='58' cy='142' r='0.5' fill='%23FFE27A' fill-opacity='0.75'/%3E%3Ccircle cx='86' cy='130' r='0.8' fill='%23FFD147' fill-opacity='0.9'/%3E%3Ccircle cx='116' cy='138' r='0.6' fill='%23FFF2B2' fill-opacity='0.84'/%3E%3Ccircle cx='142' cy='124' r='0.55' fill='%23FFE27A' fill-opacity='0.8'/%3E%3Cpath d='M32 36l0.55 1.85 1.85 0.55-1.85 0.55L32 40.8l-0.55-1.85-1.85-0.55 1.85-0.55z' fill='%23FFE88C' fill-opacity='0.95'/%3E%3Cpath d='M94 38l0.6 2 2 0.6-2 0.6-0.6 2-0.6-2-2-0.6 2-0.6z' fill='%23FFF4C2' fill-opacity='0.92'/%3E%3Cpath d='M64 74l0.65 2.1 2.1 0.65-2.1 0.65L64 79.5l-0.65-2.1-2.1-0.65 2.1-0.65z' fill='%23FFD452' fill-opacity='0.95'/%3E%3Cpath d='M122 76l0.55 1.75 1.75 0.55-1.75 0.55-0.55 1.75-0.55-1.75-1.75-0.55 1.75-0.55z' fill='%23FFE88C' fill-opacity='0.9'/%3E%3Cpath d='M36 116l0.6 1.95 1.95 0.6-1.95 0.6-0.6 1.95-0.6-1.95-1.95-0.6 1.95-0.6z' fill='%23FFF4C2' fill-opacity='0.92'/%3E%3Cpath d='M104 118l0.65 2.1 2.1 0.65-2.1 0.65-0.65 2.1-0.65-2.1-2.1-0.65 2.1-0.65z' fill='%23FFD452' fill-opacity='0.95'/%3E%3C/g%3E%3C/svg%3E")`;

const goldGlitterDiagonalMask =
  "linear-gradient(132deg, transparent 14%, rgba(0, 0, 0, 0.45) 34%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 0.45) 66%, transparent 86%)";

const CHROME_STAR_PATH =
  "M32 2 C33.4 38 35.2 46.6 62 50 C35.2 53.4 33.4 62 32 98 C30.6 62 28.8 53.4 2 50 C28.8 46.6 30.6 38 32 2 Z";

function ChromeSparkle({
  size = 34,
  rotate = -4,
  style,
}: {
  size?: number;
  rotate?: number;
  style?: React.CSSProperties;
}) {
  const uid = useId().replace(/:/g, "");
  const width = Math.round(size * 0.64);

  return (
    <svg
      aria-hidden="true"
      width={width}
      height={size}
      viewBox="0 0 64 100"
      fill="none"
      style={{
        pointerEvents: "none",
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        ...style,
      }}
    >
      <defs>
        <clipPath id={`${uid}-clip`}>
          <path d={CHROME_STAR_PATH} />
        </clipPath>
        {/* Top-Left bevel facet: cool silver -> dark chrome horizon -> electric cobalt -> cyan */}
        <linearGradient id={`${uid}-tl`} x1="12" y1="26" x2="34" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4ECF8" />
          <stop offset="36%" stopColor="#8594B4" />
          <stop offset="62%" stopColor="#172040" />
          <stop offset="82%" stopColor="#0B46FF" />
          <stop offset="100%" stopColor="#6EF2FF" />
        </linearGradient>
        {/* Top-Right bevel facet: warm ivory -> copper orange -> dark crease -> ice white -> cyan */}
        <linearGradient id={`${uid}-tr`} x1="31" y1="20" x2="56" y2="51" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0D8" />
          <stop offset="30%" stopColor="#FF7A1A" />
          <stop offset="52%" stopColor="#261E30" />
          <stop offset="72%" stopColor="#EFF8FF" />
          <stop offset="90%" stopColor="#2EE8FF" />
          <stop offset="100%" stopColor="#0E4BFF" />
        </linearGradient>
        {/* Bottom-Left bevel facet: electric blue -> bright cyan -> chrome white -> slate -> dark rim */}
        <linearGradient id={`${uid}-bl`} x1="6" y1="50" x2="32" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B44FF" />
          <stop offset="28%" stopColor="#46ECFF" />
          <stop offset="56%" stopColor="#F4F9FF" />
          <stop offset="78%" stopColor="#6D7A9C" />
          <stop offset="100%" stopColor="#141F48" />
        </linearGradient>
        {/* Bottom-Right bevel facet: bright specular -> fiery amber -> silver -> cyan -> cobalt tip */}
        <linearGradient id={`${uid}-br`} x1="32" y1="50" x2="54" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="22%" stopColor="#FF7A18" />
          <stop offset="48%" stopColor="#DAE8FA" />
          <stop offset="72%" stopColor="#2AE5FF" />
          <stop offset="100%" stopColor="#0C45FF" />
        </linearGradient>
        {/* Vertical ridge specular highlight */}
        <linearGradient id={`${uid}-vspine`} x1="32" y1="4" x2="32" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="26%" stopColor="#90F4FF" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="74%" stopColor="#4CEBFF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        {/* Horizontal ridge specular highlight */}
        <linearGradient id={`${uid}-hspine`} x1="4" y1="50" x2="60" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#58ECFF" />
          <stop offset="35%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#FFFFFF" />
          <stop offset="74%" stopColor="#74F2FF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        {/* Vivid cobalt blue left-core reflection (pure gradient, zero blur filter) */}
        <radialGradient id={`${uid}-blue`} cx="27.5" cy="50" r="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#003BFF" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#007BFF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#00C8FF" stopOpacity="0" />
        </radialGradient>
        {/* Warm copper-orange right-core reflection */}
        <radialGradient id={`${uid}-orange`} cx="36.5" cy="52.5" r="11.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7315" stopOpacity="0.94" />
          <stop offset="52%" stopColor="#FFB04C" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#FF7315" stopOpacity="0" />
        </radialGradient>
        {/* Soft white center specular bloom */}
        <radialGradient id={`${uid}-core`} cx="32.4" cy="49.7" r="5.2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        {/* Outer luminous halo (filter-free for iOS GPU safety) */}
        <radialGradient id={`${uid}-halo`} cx="32" cy="50" r="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="40%" stopColor="#74F2FF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#74F2FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="32" cy="50" r="24" fill={`url(#${uid}-halo)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        {/* 4 Beveled Quadrants */}
        <path d="M32 2 L32 50 L2 50 C28.8 46.6 30.6 38 32 2 Z" fill={`url(#${uid}-tl)`} />
        <path d="M32 2 C33.4 38 35.2 46.6 62 50 L32 50 Z" fill={`url(#${uid}-tr)`} />
        <path d="M2 50 L32 50 L32 98 C30.6 62 28.8 53.4 2 50 Z" fill={`url(#${uid}-bl)`} />
        <path d="M62 50 C35.2 53.4 33.4 62 32 98 L32 50 Z" fill={`url(#${uid}-br)`} />

        {/* Liquid Chrome Horizon Reflections (filter-free for iOS GPU safety) */}
        <ellipse cx="27.5" cy="50" rx="7.5" ry="12" fill={`url(#${uid}-blue)`} />
        <ellipse cx="36.5" cy="52.5" rx="7" ry="10.5" fill={`url(#${uid}-orange)`} />

        {/* Upper-right warm copper ridge & lower-left electric cobalt ridge */}
        <path
          d="M32.3 8 C33.4 35 34.8 44 41 48.2 C35 46.5 33.2 39 32.1 12 Z"
          fill="#FF8422"
          opacity="0.72"
        />
        <path
          d="M31.7 92 C30.6 65 29.2 56 23 51.8 C29 53.5 30.8 61 31.9 88 Z"
          fill="#0A3DFF"
          opacity="0.75"
        />

        {/* Horizontal arm cyan metallic sheen */}
        <path d="M34 49.4 L59 50 L35.5 52 Z" fill="#3BEAFF" opacity="0.72" />
        <path d="M4 50 L29.5 48.2 L28.5 51.2 Z" fill="#2AD9FF" opacity="0.7" />

        {/* Sharp White-Cyan Specular Ridges */}
        <path
          d="M32 4 C32.7 36 32.9 46 32.6 50 C32.9 54 32.7 64 32 96 C31.5 64 31.3 54 31.6 50 C31.3 46 31.5 36 32 4 Z"
          fill={`url(#${uid}-vspine)`}
          opacity="0.96"
        />
        <path
          d="M5 50 C22 49.1 29 48.9 32 49.5 C35 48.9 42 49.1 59 50 C42 50.9 35 50.9 32 50.5 C29 50.9 22 50.9 5 50 Z"
          fill={`url(#${uid}-hspine)`}
          opacity="0.94"
        />
        <circle cx="32.4" cy="49.7" r="4.6" fill={`url(#${uid}-core)`} />
      </g>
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
      showGlare={true}
      holographic={true}
      sheenOpacity={0.5}
      glowColor="rgba(255, 255, 255, 0.14)"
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
              clipPath: "inset(0 round 2.85rem 1.1rem 1.1rem 1.1rem)",
              background: item.frontGradient,
              boxShadow:
                "0 24px 48px -14px rgba(0, 0, 0, 0.85), inset 0 1.5px 0 rgba(255, 255, 255, 0.72), inset 1px 0 0 rgba(255, 255, 255, 0.3)",
              border: "1px solid rgba(255, 255, 255, 0.44)",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "1fr 34px",
            }}
          >
            {/* Glossy diagonal foil & glass reflection */}
            <div
              aria-hidden="true"
              className="card-gloss-sweep"
              style={{
                position: "absolute",
                inset: "-20%",
                background:
                  "linear-gradient(122deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.06) 24%, transparent 42%, rgba(168,242,255,0.22) 56%, rgba(255,255,255,0.34) 61%, rgba(244,180,255,0.16) 68%, transparent 82%)",
                mixBlendMode: "screen",
                pointerEvents: "none",
              }}
            />

            {/* Subtle sparse stardust texture */}
            <div
              aria-hidden="true"
              className="card-glitter-twinkle"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: sparklePatternBg,
                backgroundSize: "240px 240px",
                mixBlendMode: "screen",
                pointerEvents: "none",
              }}
            />

            {/* Gold/yellow diagonal glitter trail (bottom-left to top-right, 50% opacity) */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: goldGlitterSweepBg,
                backgroundSize: "150px 150px",
                opacity: 0.5,
                mixBlendMode: "screen",
                maskImage: goldGlitterDiagonalMask,
                WebkitMaskImage: goldGlitterDiagonalMask,
                pointerEvents: "none",
              }}
            />

            {/* Accent Chrome Sparkles across card */}
            <ChromeSparkle
              size={20}
              rotate={8}
              style={{ position: "absolute", top: "48%", left: 4, zIndex: 3 }}
            />
            <ChromeSparkle
              size={44}
              rotate={-4}
              style={{ position: "absolute", bottom: 38, right: 20, zIndex: 3 }}
            />
            <ChromeSparkle
              size={16}
              rotate={12}
              style={{ position: "absolute", bottom: 78, right: 42, zIndex: 3 }}
            />
            <ChromeSparkle
              size={17}
              rotate={5}
              style={{ position: "absolute", top: 10, right: 26, zIndex: 3 }}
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

                {/* Chrome 4-Point 3D Liquid-Metal Sparkles */}
                <ChromeSparkle
                  size={42}
                  rotate={-5}
                  style={{ position: "absolute", top: -18, right: -12, zIndex: 3 }}
                />
                <ChromeSparkle
                  size={20}
                  rotate={7}
                  style={{ position: "absolute", top: -22, right: 14, zIndex: 3 }}
                />
                <ChromeSparkle
                  size={30}
                  rotate={-6}
                  style={{ position: "absolute", bottom: -13, left: -10, zIndex: 3 }}
                />
                <ChromeSparkle
                  size={15}
                  rotate={10}
                  style={{ position: "absolute", bottom: 6, left: -15, zIndex: 3 }}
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
                backgroundImage: `linear-gradient(90deg, rgba(255, 255, 255, 0.34) 0%, transparent 38%, rgba(255, 255, 255, 0.16) 100%), ${item.spineGradient}`,
                borderLeft: "1px solid rgba(255, 255, 255, 0.48)",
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
              clipPath: "inset(0 round 1.1rem 2.85rem 1.1rem 1.1rem)",
              background: item.backGradient,
              boxShadow:
                "0 24px 48px -14px rgba(0, 0, 0, 0.85), inset 0 1.5px 0 rgba(255, 255, 255, 0.65), inset -1px 0 0 rgba(255, 255, 255, 0.25)",
              border: "1px solid rgba(255, 255, 255, 0.42)",
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "34px 1fr",
            }}
          >
            {/* Glossy diagonal foil & glass reflection */}
            <div
              aria-hidden="true"
              className="card-gloss-sweep"
              style={{
                position: "absolute",
                inset: "-20%",
                background:
                  "linear-gradient(122deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.05) 24%, transparent 42%, rgba(168,242,255,0.2) 56%, rgba(255,255,255,0.3) 61%, rgba(244,180,255,0.14) 68%, transparent 82%)",
                mixBlendMode: "screen",
                pointerEvents: "none",
              }}
            />

            {/* Subtle sparse stardust texture */}
            <div
              aria-hidden="true"
              className="card-glitter-twinkle"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: sparklePatternBg,
                backgroundSize: "240px 240px",
                mixBlendMode: "screen",
                pointerEvents: "none",
              }}
            />

            {/* Gold/yellow diagonal glitter trail (bottom-left to top-right, 50% opacity) */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: goldGlitterSweepBg,
                backgroundSize: "150px 150px",
                opacity: 0.5,
                mixBlendMode: "screen",
                maskImage: goldGlitterDiagonalMask,
                WebkitMaskImage: goldGlitterDiagonalMask,
                pointerEvents: "none",
              }}
            />

            {/* Back face Chrome Sparkles */}
            <ChromeSparkle
              size={34}
              rotate={-6}
              style={{ position: "absolute", top: 14, right: 14, zIndex: 3 }}
            />
            <ChromeSparkle
              size={18}
              rotate={8}
              style={{ position: "absolute", top: 10, right: 42, zIndex: 3 }}
            />
            <ChromeSparkle
              size={28}
              rotate={5}
              style={{ position: "absolute", bottom: 64, left: 24, zIndex: 3 }}
            />

            {/* Left Vertical Foil Spine (Mirrored Back) */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                backgroundImage: `linear-gradient(90deg, rgba(255, 255, 255, 0.16) 0%, transparent 62%, rgba(255, 255, 255, 0.34) 100%), ${item.spineGradient}`,
                borderRight: "1px solid rgba(255, 255, 255, 0.45)",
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

              <ChromeSparkle size={22} rotate={-4} />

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
  const canHover = useCanHover();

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
                  whileHover={canHover ? { scale: 1.06, borderColor: "rgba(255,255,255,0.55)", backgroundColor: "rgba(255,255,255,0.1)" } : undefined}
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
                  whileHover={canHover ? { scale: 1.06, borderColor: "rgba(255,255,255,0.55)", backgroundColor: "rgba(255,255,255,0.1)" } : undefined}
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
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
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
