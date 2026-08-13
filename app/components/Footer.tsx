"use client";

import { useState } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";

const quickLinks = [
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Freelance", href: "#freelance" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/kevinsafrisal", icon: "↗" },
  { label: "LinkedIn", href: "https://linkedin.com/in/kevinsafrisal", icon: "↗" },
  { label: "Email", href: "mailto:kevin.safrisal@student.its.ac.id", icon: "✉" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [isTopHovered, setIsTopHovered] = useState(false);

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // Use framer-motion animate() to drive scrollTo via RAF.
    // This bypasses browser prefers-reduced-motion and CSS scroll-behavior.
    const start = window.scrollY;
    animate(start, 0, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        window.scrollTo(0, latest);
      },
    });
  };

  return (
    <footer
      className="bg-footer"
      style={{
        position: "relative",
        paddingTop: "3.5rem",
        paddingBottom: "2rem",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Top gradient line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(73,135,164,0.4), transparent)",
        }}
      />

      <div className="section-container">

        <div className="footer-3col" style={{ marginBottom: "2.5rem" }}>
          {/* Col 1 — Logo + tagline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ color: "white", fontWeight: 700, fontSize: "1rem" }}>
                Kevin Safrisal{" "}
                <span style={{ color: "#D3EBF9" }}>Maulana</span>
              </span>
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#D3EBF9",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
            </div>

            <p
              style={{
                color: "rgba(255,255,255,0.38)",
                fontSize: "0.78rem",
                lineHeight: 1.8,
                maxWidth: "22rem",
              }}
            >
              Bridging industrial automation with modern web engineering.
              Engineering the future, one system at a time.
            </p>

            {/* Social links */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.25rem" }}>
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ borderColor: "rgba(73,135,164,0.6)", color: "#D3EBF9" }}
                  style={{
                    color: "rgba(255,255,255,0.45)",
                    fontSize: "0.72rem",
                    fontWeight: 500,
                    padding: "5px 14px",
                    borderRadius: 9999,
                    border: "1px solid rgba(255,255,255,0.1)",
                    background: "rgba(255,255,255,0.04)",
                    textDecoration: "none",
                    display: "inline-block",
                    transition: "all 0.2s",
                  }}
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>


          {/* Col 3 — Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <span
              style={{
                color: "rgba(255,255,255,0.28)",
                fontSize: "0.65rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: "0.25rem",
              }}
            >
              Info
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", marginTop: 4 }}>
                📍 Surabaya, Indonesia
              </p>
            </div>

            {/* Open to work badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                background: "rgba(74,222,128,0.08)",
                border: "1px solid rgba(74,222,128,0.2)",
                padding: "5px 14px",
                borderRadius: 9999,
                marginTop: "0.25rem",
                width: "fit-content",
              }}
            >
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#4ade80",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
              <span style={{ color: "#4ade80", fontSize: "0.7rem", fontWeight: 600 }}>
                Open to opportunities
              </span>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <p style={{ color: "rgba(255,255,255,0.22)", fontSize: "0.72rem" }}>
            © {year} Kevin Safrisal Maulana. All rights reserved.
          </p>

          {/* Small back to top button with hover "Top" text and smooth scroll */}
          <motion.a
            href="#overview"
            onClick={handleScrollToTop}
            onMouseEnter={() => setIsTopHovered(true)}
            onMouseLeave={() => setIsTopHovered(false)}
            whileHover={{
              scale: 1.05,
              background: "rgba(73,135,164,0.35)",
              borderColor: "#D3EBF9",
              boxShadow: "0 0 20px rgba(73,135,164,0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            aria-label="Scroll back to top"
            title="Scroll back to top"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              height: 34,
              paddingLeft: isTopHovered ? 14 : 10,
              paddingRight: isTopHovered ? 14 : 10,
              borderRadius: 9999,
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.14)",
              color: "#D3EBF9",
              textDecoration: "none",
              fontSize: "0.85rem",
              fontWeight: 600,
              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              cursor: "pointer",
            }}
          >
            <span style={{ fontSize: "0.9rem", fontWeight: 700 }}>↑</span>
            <AnimatePresence>
              {isTopHovered && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  style={{
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "#D3EBF9",
                  }}
                >
                  Top
                </motion.span>
              )}
            </AnimatePresence>
          </motion.a>
        </div>

      </div>
    </footer>
  );
}
