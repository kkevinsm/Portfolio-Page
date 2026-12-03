"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRef, useEffect } from "react";
import TiltCard from "./TiltCard";

const portfolioItems = [
  {
    id: "fl-safari",
    serial: "#01",
    title: "Safari Karya Maju",
    url: "safarikaryamaju.id",
    href: "https://safarikaryamaju.id",
    type: "Company Profile",
    category: "Business Website",
    description:
      "Company profile website built for Safari Karya Maju, presenting their services, portfolio, and brand identity to clients online.",
    tags: ["Company Profile", "Responsive", "SEO"],
    accentColor: "#7CE8FF",
    accentBg: "rgba(124, 232, 255, 0.12)",
    accentBorder: "rgba(124, 232, 255, 0.34)",
    foilGradient:
      "linear-gradient(155deg, rgba(124,232,255,0.22) 0%, rgba(165,161,245,0.22) 48%, rgba(20,20,26,0.96) 100%)",
    screenshot: "/images/freelance/skm.png",
    screenshotAlt: "Safarikaryamaju.id website screenshot",
    status: "Live",
  },
  {
    id: "fl-rekaruang",
    serial: "#02",
    title: "Reka Ruang",
    url: "rekaruang.space",
    href: "https://rekaruang.space",
    type: "Interior Design Platform",
    category: "Service Platform",
    description:
      "Service platform for an interior design studio, featuring a portfolio gallery, service catalog, and inquiry system.",
    tags: ["Interior Design", "Portfolio Gallery", "Service Catalog"],
    accentColor: "#A5A1F5",
    accentBg: "rgba(165, 161, 245, 0.14)",
    accentBorder: "rgba(165, 161, 245, 0.36)",
    foilGradient:
      "linear-gradient(155deg, rgba(244,155,139,0.22) 0%, rgba(165,161,245,0.24) 48%, rgba(20,20,26,0.96) 100%)",
    screenshot: "/images/freelance/rekaruang.png",
    screenshotAlt: "Rekaruang.space website screenshot",
    status: "Live",
  },
  {
    id: "fl-sharp",
    serial: "#03",
    title: "Centralized Production Monitoring",
    url: "PT Sharp Electronics Indonesia",
    href: null,
    type: "Industrial Dashboard",
    category: "Internal System",
    description:
      "Full-stack centralized production monitoring dashboard for PT Sharp Electronics Indonesia's factory floor, built with Node-RED and .NET Framework for 22 PLCs and HMIs.",
    tags: ["Node-RED", ".NET Framework", "Real-time", "PLC", "IIoT"],
    accentColor: "#F7C46C",
    accentBg: "rgba(247, 196, 108, 0.14)",
    accentBorder: "rgba(247, 196, 108, 0.36)",
    foilGradient:
      "linear-gradient(155deg, rgba(247,196,108,0.22) 0%, rgba(244,155,139,0.2) 48%, rgba(20,20,26,0.96) 100%)",
    screenshot: "/images/freelance/sharp.png",
    screenshotAlt: "Sharp Electronics production monitoring dashboard screenshot",
    status: "Internal",
  },
  {
    id: "fl-eraport",
    serial: "#04",
    title: "E-Raport 2026 System",
    url: "github.com/kkevinsm/E-Raport-2026",
    href: "https://github.com/kkevinsm/E-Raport-2026",
    type: "Academic Management",
    category: "Web Application",
    description:
      "Automated web-based report card management system designed to streamline student grading, report generation, and academic tracking.",
    tags: ["Laravel", "Report Card", "Web App", "Academic System"],
    accentColor: "#7CE8FF",
    accentBg: "rgba(124, 232, 255, 0.12)",
    accentBorder: "rgba(124, 232, 255, 0.34)",
    foilGradient:
      "linear-gradient(155deg, rgba(124,232,255,0.2) 0%, rgba(203,239,108,0.18) 48%, rgba(20,20,26,0.96) 100%)",
    screenshot: null,
    screenshotAlt: "E-Raport 2026 system preview",
    status: "Open Source",
  },
  {
    id: "fl-evote",
    serial: "#05",
    title: "Customizable Organization E-Vote",
    url: "Organization E-Voting System",
    href: null,
    type: "Voting Platform",
    category: "Web Application",
    description:
      "Customizable online e-voting platform for organization elections with real-time vote counting, candidate management, and ballot verification.",
    tags: ["Laravel", "React", "E-Voting", "Real-time"],
    accentColor: "#CBEF6C",
    accentBg: "rgba(203, 239, 108, 0.12)",
    accentBorder: "rgba(203, 239, 108, 0.34)",
    foilGradient:
      "linear-gradient(155deg, rgba(203,239,108,0.22) 0%, rgba(165,161,245,0.2) 48%, rgba(20,20,26,0.96) 100%)",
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

function ScreenshotSlot({
  screenshot,
  alt,
  accentColor,
  accentBorder,
  foilGradient,
  serial,
  title,
}: {
  screenshot: string | null;
  alt: string;
  accentColor: string;
  accentBorder: string;
  foilGradient: string;
  serial: string;
  title: string;
}) {
  if (screenshot) {
    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "16/10",
          borderRadius: "1.35rem 0.65rem 0.65rem 0.65rem",
          overflow: "hidden",
          border: `1px solid ${accentBorder}`,
          background: "#0e0e12",
        }}
      >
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

  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "16/10",
        borderRadius: "1.35rem 0.65rem 0.65rem 0.65rem",
        background: foilGradient,
        border: `1px dashed ${accentBorder}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        position: "relative",
        overflow: "hidden",
        padding: "1rem",
        textAlign: "center",
      }}
    >
      <span
        className="font-display"
        style={{ color: accentColor, fontSize: "1.6rem", fontWeight: 800, lineHeight: 1 }}
      >
        {serial}
      </span>
      <p style={{ color: "#F5F5F7", fontSize: "0.78rem", fontWeight: 600 }}>{title}</p>
      <p style={{ color: "rgba(245, 245, 247, 0.65)", fontSize: "0.68rem" }}>
        Screenshot preview coming soon
      </p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, { bg: string; color: string }> = {
    Live: { bg: "rgba(203, 239, 108, 0.14)", color: "#CBEF6C" },
    Internal: { bg: "rgba(247, 196, 108, 0.14)", color: "#F7C46C" },
    "Open Source": { bg: "rgba(124, 232, 255, 0.14)", color: "#7CE8FF" },
    Default: { bg: "rgba(255, 255, 255, 0.08)", color: "#F5F5F7" },
  };
  const s = styles[status] ?? styles.Default;
  return (
    <span
      className="font-condensed"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: s.bg,
        border: `1px solid ${s.color}44`,
        color: s.color,
        padding: "2px 10px",
        borderRadius: 9999,
        fontSize: "0.72rem",
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: s.color,
          display: "inline-block",
        }}
      />
      {status}
    </span>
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
      className="bg-freelance"
      style={{ paddingTop: "6.5rem", paddingBottom: "6.5rem", position: "relative" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(124, 232, 255, 0.38), transparent)",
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
              color: "#7CE8FF",
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: "0.6rem",
            }}
          >
            Selected Editions · #01–05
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
                Web <span style={{ color: "#7CE8FF" }}>Development</span> Portfolio
              </h2>
              <p style={{ color: "rgba(245, 245, 247, 0.62)", fontSize: "0.92rem", marginTop: "0.6rem" }}>
                Client websites and custom web applications delivered under Bangun Program Jaya.
              </p>
            </div>

            {/* Right Controls + BPJ Vendor Badge */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                <motion.button
                  whileHover={{ scale: 1.06, borderColor: "#7CE8FF", backgroundColor: "rgba(124,232,255,0.14)" }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => scroll("left")}
                  aria-label="Scroll projects left"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "rgba(18, 18, 22, 0.78)",
                    border: "1px solid rgba(124, 232, 255, 0.42)",
                    color: "#7CE8FF",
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
                  whileHover={{ scale: 1.06, borderColor: "#7CE8FF", backgroundColor: "rgba(124,232,255,0.14)" }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => scroll("right")}
                  aria-label="Scroll projects right"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "rgba(18, 18, 22, 0.78)",
                    border: "1px solid rgba(124, 232, 255, 0.42)",
                    color: "#7CE8FF",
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
                  background: "#15151B",
                  border: "1px solid rgba(124, 232, 255, 0.3)",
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
                      color: "#7CE8FF",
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
            gap: "1.25rem",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            paddingTop: "1.5rem",
            paddingBottom: "1.75rem",
            paddingLeft: "0.25rem",
            paddingRight: "0.25rem",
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
              transition={{ duration: 0.65, delay: (idx % 5) * 0.06, ease: [0.22, 1, 0.36, 1] }}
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
                maxTilt={5}
                holographic
                glowColor={`${item.accentColor}38`}
                style={{
                  background: "#14141A",
                  backgroundImage: item.foilGradient,
                  border: `1px solid ${item.accentBorder}`,
                  borderRadius: "2.1rem 0.95rem 0.95rem 0.95rem",
                  overflow: "hidden",
                  height: "100%",
                  display: "grid",
                  gridTemplateColumns: "1fr 34px",
                  boxShadow: "0 22px 48px -18px rgba(0, 0, 0, 0.78)",
                }}
              >
                {/* Main Trading Card Content */}
                <div
                  style={{
                    padding: "1.15rem 1rem 1.15rem 1.2rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.85rem",
                    minWidth: 0,
                  }}
                >
                  {/* Screenshot Slot */}
                  <ScreenshotSlot
                    screenshot={item.screenshot}
                    alt={item.screenshotAlt}
                    accentColor={item.accentColor}
                    accentBorder={item.accentBorder}
                    foilGradient={item.foilGradient}
                    serial={item.serial}
                    title={item.title}
                  />

                  {/* Status + Title */}
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                      <StatusBadge status={item.status} />
                      <span
                        className="font-condensed"
                        style={{
                          color: "rgba(245, 245, 247, 0.52)",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                        }}
                      >
                        {item.type}
                      </span>
                    </div>
                    <h3
                      className="font-condensed"
                      style={{
                        color: "#F5F5F7",
                        fontWeight: 800,
                        fontSize: "1.45rem",
                        lineHeight: 1.12,
                        letterSpacing: "0.01em",
                      }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      color: "rgba(245, 245, 247, 0.72)",
                      fontSize: "0.8rem",
                      lineHeight: 1.62,
                      flex: 1,
                    }}
                  >
                    {item.description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          background: "rgba(18, 18, 22, 0.65)",
                          border: "1px solid rgba(255, 255, 255, 0.14)",
                          color: "rgba(245, 245, 247, 0.84)",
                          fontSize: "0.68rem",
                          padding: "3px 9px",
                          borderRadius: 9999,
                          fontWeight: 500,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer */}
                  <div
                    style={{
                      borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                      paddingTop: "0.7rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.5rem",
                    }}
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${item.title}`}
                        style={{
                          color: item.accentColor,
                          fontSize: "0.76rem",
                          fontWeight: 600,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          textDecoration: "none",
                        }}
                      >
                        <span>{item.url}</span>
                        <svg
                          aria-hidden="true"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    ) : (
                      <span style={{ color: "rgba(245, 245, 247, 0.65)", fontSize: "0.74rem" }}>
                        {item.url}
                      </span>
                    )}
                  </div>
                </div>

                {/* Vertical Foil Metadata Strip (Inspired by 2026 WRAPPED Trading Cards) */}
                <div
                  style={{
                    borderLeft: "1px solid rgba(255, 255, 255, 0.12)",
                    background: "rgba(10, 10, 14, 0.45)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "1rem 0",
                    userSelect: "none",
                  }}
                >
                  <span
                    className="font-condensed"
                    style={{
                      writingMode: "vertical-rl",
                      textOrientation: "mixed",
                      color: item.accentColor,
                      fontSize: "0.76rem",
                      fontWeight: 800,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.category}
                  </span>
                  <span
                    className="font-condensed"
                    style={{
                      color: "rgba(245, 245, 247, 0.55)",
                      fontSize: "0.78rem",
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {item.serial}
                  </span>
                </div>
              </TiltCard>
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
          <p style={{ color: "rgba(245, 245, 247, 0.6)", fontSize: "0.86rem" }}>
            Need a website or custom platform?{" "}
            <a
              href="#contact"
              style={{
                color: "#7CE8FF",
                fontWeight: 600,
                textDecoration: "none",
                borderBottom: "1px solid rgba(124, 232, 255, 0.5)",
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
