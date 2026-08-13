"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import TiltCard from "./TiltCard";

/* ─────────────────────────────────────────────
   PORTFOLIO DATA
───────────────────────────────────────────── */
const portfolioItems = [
  {
    id: "fl-safari",
    title: "Safari Karya Maju",
    url: "safarikaryamaju.id",
    href: "https://safarikaryamaju.id",
    type: "Company Profile",
    category: "Business Website",
    description:
      "Professional company profile website built for Safari Karya Maju, presenting their services, portfolio, and brand identity to clients online.",
    tags: ["Company Profile", "Responsive", "SEO"],
    accentColor: "#4987A4",
    accentBg: "rgba(73,135,164,0.12)",
    accentBorder: "rgba(73,135,164,0.3)",
    icon: "🏢",
    screenshot: "/images/freelance/skm.png",
    screenshotAlt: "Safarikaryamaju.id website screenshot",
    status: "Live",
  },
  {
    id: "fl-rekaruang",
    title: "Reka Ruang",
    url: "rekaruang.space",
    href: "https://rekaruang.space",
    type: "Interior Design Platform",
    category: "Service Platform",
    description:
      "A modern service platform for an interior design studio, featuring a portfolio gallery, service catalog, and inquiry system to attract clients.",
    tags: ["Interior Design", "Portfolio Gallery", "Service Catalog"],
    accentColor: "#c084fc",
    accentBg: "rgba(192,132,252,0.1)",
    accentBorder: "rgba(192,132,252,0.28)",
    icon: "🏠",
    screenshot: "/images/freelance/rekaruang.png",
    screenshotAlt: "Rekaruang.space website screenshot",
    status: "Live",
  },
  {
    id: "fl-sharp",
    title: "Centralized Production Monitoring",
    url: "PT Sharp Electronics Indonesia",
    href: null,
    type: "Industrial Dashboard",
    category: "Internal System",
    description:
      "A full-stack centralized production monitoring dashboard for PT Sharp Electronics Indonesia's factory floor. Built with Node-RED and .NET Framework for real-time visualization of 22 PLCs and HMIs.",
    tags: ["Node-RED", ".NET Framework", "Real-time", "PLC", "Industrial IoT"],
    accentColor: "#f59e0b",
    accentBg: "rgba(245,158,11,0.1)",
    accentBorder: "rgba(245,158,11,0.28)",
    icon: "🏭",
    screenshot: "/images/freelance/sharp.png",
    screenshotAlt: "Sharp Electronics production monitoring dashboard screenshot",
    status: "Internal",
  },
  {
    id: "fl-eraport",
    title: "E-Raport 2026 System",
    url: "github.com/kkevinsm/E-Raport-2026",
    href: "https://github.com/kkevinsm/E-Raport-2026",
    type: "Academic Management",
    category: "Web Application",
    description:
      "An automated web-based report card management system designed to streamline student grading, report generation, and academic performance tracking efficiently.",
    tags: ["Laravel", "Report Card", "Web App", "Academic System"],
    accentColor: "#38bdf8",
    accentBg: "rgba(56,189,248,0.1)",
    accentBorder: "rgba(56,189,248,0.28)",
    icon: "📊",
    screenshot: null,
    screenshotAlt: "E-Raport 2026 system screenshot",
    status: "Open Source",
  },
  {
    id: "fl-evote",
    title: "Customizable Organization E-Vote",
    url: "Organization E-Voting System",
    href: null,
    type: "Voting Platform",
    category: "Web Application",
    description:
      "A secure, customizable online e-voting platform for organization elections, featuring real-time vote counting, candidate management, and tamper-proof ballot verification.",
    tags: ["Laravel", "React", "E-Voting", "Real-time", "Organization"],
    accentColor: "#4ade80",
    accentBg: "rgba(74,222,128,0.1)",
    accentBorder: "rgba(74,222,128,0.28)",
    icon: "🗳️",
    screenshot: null,
    screenshotAlt: "Organization E-Vote platform screenshot",
    status: "Live",
  },
];

// Duplicated items for 3-set seamless infinite loop
const displayItems = [
  ...portfolioItems.map((item, idx) => ({ ...item, uniqueKey: `set0-${item.id}-${idx}` })),
  ...portfolioItems.map((item, idx) => ({ ...item, uniqueKey: `set1-${item.id}-${idx}` })),
  ...portfolioItems.map((item, idx) => ({ ...item, uniqueKey: `set2-${item.id}-${idx}` })),
];

// ── Screenshot Placeholder Component ──────────────────────
function ScreenshotSlot({
  screenshot,
  alt,
  accentColor,
  accentBg,
  accentBorder,
  icon,
  title,
}: {
  screenshot: string | null;
  alt: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  icon: string;
  title: string;
}) {
  if (screenshot) {
    return (
      <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", borderRadius: "0.75rem", overflow: "hidden", border: `1px solid ${accentBorder}` }}>
        <Image
          src={screenshot}
          alt={alt}
          fill
          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
          style={{ objectFit: "cover" }}
        />
      </div>
    );
  }

  // Placeholder
  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "16/9",
        borderRadius: "0.75rem",
        background: `linear-gradient(135deg, ${accentBg}, rgba(255,255,255,0.02))`,
        border: `2px dashed ${accentBorder}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(${accentBorder} 1px, transparent 1px), linear-gradient(90deg, ${accentBorder} 1px, transparent 1px)`, backgroundSize: "24px 24px", opacity: 0.3 }} />
      {/* Fake browser bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 24, background: "rgba(0,0,0,0.25)", borderBottom: `1px solid ${accentBorder}`, display: "flex", alignItems: "center", paddingLeft: 10, gap: 5 }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <div key={c} style={{ width: 7, height: 7, borderRadius: "50%", background: c, opacity: 0.7 }} />
        ))}
        <div style={{ marginLeft: 8, flex: 1, height: 10, background: "rgba(255,255,255,0.08)", borderRadius: 4 }} />
      </div>
      {/* Content */}
      <span style={{ fontSize: "2rem", zIndex: 1 }}>{icon}</span>
      <div style={{ textAlign: "center", zIndex: 1 }}>
        <p style={{ color: accentColor, fontSize: "0.75rem", fontWeight: 700 }}>{title}</p>
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.65rem", marginTop: 4 }}>
          Screenshot coming soon
        </p>
      </div>
    </div>
  );
}

// ── Status Badge ──────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, { bg: string; color: string; dot: string }> = {
    Live: { bg: "rgba(74,222,128,0.1)", color: "#4ade80", dot: "#4ade80" },
    Internal: { bg: "rgba(251,191,36,0.1)", color: "#fbbf24", dot: "#fbbf24" },
    "Open Source": { bg: "rgba(56,189,248,0.1)", color: "#38bdf8", dot: "#38bdf8" },
    Default: { bg: "rgba(148,163,184,0.1)", color: "#94a3b8", dot: "#94a3b8" },
  };
  const s = colors[status] ?? colors["Default"];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5, background: s.bg, border: `1px solid ${s.color}30`, padding: "3px 10px", borderRadius: 9999 }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot, display: "inline-block" }} />
      <span style={{ color: s.color, fontSize: "0.65rem", fontWeight: 700 }}>{status}</span>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────
export default function FreelanceSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);

  // Initialize carousel scroll position to start at set 1 (middle set)
  useEffect(() => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const firstCard = container.querySelector<HTMLElement>(".portfolio-carousel-item");
      if (firstCard) {
        const cardWidth = firstCard.offsetWidth + 20;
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

    const cardWidth = firstCard.offsetWidth + 20;
    const setWidth = portfolioItems.length * cardWidth;
    const currentScroll = container.scrollLeft;

    let targetScroll = 0;
    if (direction === "right") {
      targetScroll = currentScroll + cardWidth;
    } else {
      targetScroll = currentScroll - cardWidth;
    }

    isAnimatingRef.current = true;
    const startScroll = currentScroll;
    const distance = targetScroll - startScroll;
    const duration = 520;
    const startTime = performance.now();

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    container.style.scrollSnapType = "none";

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = easeOutQuart(progress);

      container.scrollLeft = startScroll + distance * ease;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Seamless position normalization without rewind jump!
        if (container.scrollLeft >= setWidth * 2 - 15) {
          container.scrollLeft = container.scrollLeft - setWidth;
        } else if (container.scrollLeft < setWidth - 15) {
          container.scrollLeft = container.scrollLeft + setWidth;
        }

        container.style.scrollSnapType = "x mandatory";
        isAnimatingRef.current = false;
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <section id="freelance" className="bg-freelance" style={{ paddingTop: "6rem", paddingBottom: "6rem", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(73,135,164,0.4), transparent)" }} />

      <div className="section-container">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(16px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "3rem" }}
        >
          {/* Label */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
            <span style={{ color: "#4987A4", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Freelance Work</span>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
          </div>

          {/* Title row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }}>
            <div>
              <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "white", lineHeight: 1.3 }}>
                Web{" "}
                <span style={{ backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Development
                </span>{" "}
                Portfolio
              </h2>
              <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem", marginTop: "0.5rem" }}>
                Client projects & custom web applications delivered under my freelance vendor.
              </p>
            </div>

            {/* Right side: Navigation Buttons + BPJ Vendor Badge */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              {/* Arrow Slider Controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <motion.button
                  whileHover={{ scale: 1.08, background: "rgba(73,135,164,0.3)" }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => scroll("left")}
                  aria-label="Scroll left"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.06)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    fontSize: "1.1rem",
                    transition: "all 0.2s",
                  }}
                >
                  ←
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.08, background: "rgba(73,135,164,0.3)" }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => scroll("right")}
                  aria-label="Scroll right"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.06)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    fontSize: "1.1rem",
                    transition: "all 0.2s",
                  }}
                >
                  →
                </motion.button>
              </div>

              {/* BPJ Vendor Badge */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.875rem",
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1px solid rgba(73,135,164,0.3)",
                  borderRadius: "0.875rem",
                  padding: "0.65rem 1.1rem",
                  flexShrink: 0,
                  cursor: "default",
                }}
              >
                <div style={{ width: 36, height: 36, borderRadius: "0.5rem", overflow: "hidden", flexShrink: 0, border: "1px solid rgba(73,135,164,0.4)" }}>
                  <Image src="/bpj_logo.png" alt="Bangun Program Jaya" width={36} height={36} style={{ objectFit: "cover", width: "100%", height: "100%" }} />
                </div>
                <div>
                  <div style={{ color: "white", fontWeight: 700, fontSize: "0.82rem", lineHeight: 1.2 }}>Bangun Program Jaya</div>
                  <div style={{ color: "#4987A4", fontSize: "0.62rem", fontWeight: 600, marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em" }}>Web Development Vendor</div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ── Scrollable Horizontal Carousel ── */}
        <div
          ref={scrollRef}
          className="portfolio-carousel"
          style={{
            display: "flex",
            gap: "1.25rem",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            paddingTop: "1.5rem",
            paddingBottom: "1.5rem",
            paddingLeft: "0.25rem",
            paddingRight: "0.25rem",
            marginTop: "-1.5rem",
            marginBottom: "-0.5rem",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {displayItems.map((item, idx) => (
            <motion.div
              key={item.uniqueKey}
              id={item.id}
              initial={{ opacity: 0, y: 30, filter: "blur(14px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{
                scrollSnapAlign: "start",
                flex: "0 0 100%",
                maxWidth: "100%",
                display: "flex",
                flexDirection: "column",
              }}
              className="portfolio-carousel-item"
            >
              <TiltCard
                maxTilt={4}
                glowColor={`${item.accentColor}40`}
                style={{
                  background: "rgba(255, 255, 255, 0.035)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "1.1rem",
                  overflow: "hidden",
                  padding: "1.1rem",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                }}
              >
                {/* Card header accent strip matching Campus Research cards */}
                <div style={{ height: 3, margin: "-1.1rem -1.1rem 0 -1.1rem", background: `linear-gradient(to right, ${item.accentColor}60, transparent)` }} />

                {/* Project Title */}
                <h3 style={{ color: "#ffffff", fontWeight: 700, fontSize: "1.1rem", lineHeight: 1.3 }}>
                  {item.title}
                </h3>

                {/* 3. Screenshot Container (Middle) */}
                <div
                  style={{
                    width: "100%",
                    borderRadius: "0.75rem",
                    overflow: "hidden",
                    border: `1px solid ${item.accentBorder}`,
                    background: "rgba(0, 0, 0, 0.3)",
                    position: "relative",
                  }}
                >
                  <ScreenshotSlot
                    screenshot={item.screenshot}
                    alt={item.screenshotAlt}
                    accentColor={item.accentColor}
                    accentBg={item.accentBg}
                    accentBorder={item.accentBorder}
                    icon={item.icon}
                    title={item.title}
                  />
                </div>

                {/* 4. Description */}
                <p style={{ color: "rgba(255, 255, 255, 0.65)", fontSize: "0.8rem", lineHeight: 1.6, flex: 1 }}>
                  {item.description}
                </p>

                {/* 5. Tech Stack Tags (Pill buttons style) */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.1rem" }}>
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: "rgba(255, 255, 255, 0.04)",
                        border: "1px solid rgba(255, 255, 255, 0.12)",
                        color: "rgba(255, 255, 255, 0.8)",
                        fontSize: "0.68rem",
                        fontFamily: "monospace, sans-serif",
                        padding: "3px 8px",
                        borderRadius: "0.35rem",
                        fontWeight: 500,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* 6. Footer Divider & Link Icon */}
                <div
                  style={{
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                    paddingTop: "0.65rem",
                    marginTop: "0.2rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${item.title}`}
                      style={{
                        color: "rgba(255, 255, 255, 0.55)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = item.accentColor)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.55)")}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                    </a>
                  ) : (
                    <span style={{ color: "rgba(255, 255, 255, 0.25)", fontSize: "0.7rem", fontFamily: "monospace, sans-serif" }}>
                      {item.url}
                    </span>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* ── CTA Footer ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ marginTop: "2rem", textAlign: "center" }}
        >
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8rem" }}>
            💼 Need a website?{" "}
            <a href="#contact" style={{ color: "#4987A4", textDecoration: "none", borderBottom: "1px solid rgba(73,135,164,0.4)" }}>
              Let&apos;s talk
            </a>
            {" "}— available for new freelance projects.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
