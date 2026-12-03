"use client";

import { useState } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";

const socials = [
  { label: "GitHub", href: "https://github.com/kkevinsm" },
  { label: "LinkedIn", href: "https://linkedin.com/in/kevinsafrisal" },
  { label: "Email", href: "mailto:kevinsafrisal@gmail.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [isTopHovered, setIsTopHovered] = useState(false);

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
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
        paddingTop: "4rem",
        paddingBottom: "2.25rem",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Top gradient divider */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(to right, transparent, rgba(165, 161, 245, 0.38), rgba(203, 239, 108, 0.32), transparent)",
        }}
      />

      <div className="section-container">
        <div className="footer-3col" style={{ marginBottom: "2.75rem" }}>
          {/* Col 1: Identity & Socials */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
              <span
                className="font-display"
                style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.02em" }}
              >
                Kevin Safrisal <span style={{ color: "#CBEF6C" }}>Maulana</span>
              </span>
            </div>

            <p
              style={{
                color: "rgba(245, 245, 247, 0.58)",
                fontSize: "0.84rem",
                lineHeight: 1.75,
                maxWidth: "24rem",
              }}
            >
              Bridging industrial automation with modern web engineering.
            </p>

            {/* Social links */}
            <div style={{ display: "flex", gap: "0.55rem", flexWrap: "wrap", marginTop: "0.2rem" }}>
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  whileHover={{ borderColor: "#CBEF6C", color: "#CBEF6C" }}
                  style={{
                    color: "rgba(245, 245, 247, 0.78)",
                    fontSize: "0.78rem",
                    fontWeight: 500,
                    padding: "7px 16px",
                    borderRadius: 9999,
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    background: "rgba(255, 255, 255, 0.04)",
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

          {/* Col 2: Location & Availability */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            <span
              className="font-condensed"
              style={{
                color: "rgba(245, 245, 247, 0.48)",
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
              }}
            >
              Location &amp; Status
            </span>
            <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.84rem" }}>
              Surabaya, Indonesia
            </p>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(203, 239, 108, 0.1)",
                border: "1px solid rgba(203, 239, 108, 0.32)",
                padding: "6px 14px",
                borderRadius: 9999,
                width: "fit-content",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#CBEF6C",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
              <span style={{ color: "#CBEF6C", fontSize: "0.75rem", fontWeight: 600 }}>
                Open to opportunities
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            paddingTop: "1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.85rem",
          }}
        >
          <p style={{ color: "rgba(245, 245, 247, 0.45)", fontSize: "0.76rem" }}>
            © {year} Kevin Safrisal Maulana. All rights reserved.
          </p>

          <motion.a
            href="#overview"
            onClick={handleScrollToTop}
            onMouseEnter={() => setIsTopHovered(true)}
            onMouseLeave={() => setIsTopHovered(false)}
            whileHover={{
              scale: 1.05,
              borderColor: "#CBEF6C",
              backgroundColor: "rgba(203, 239, 108, 0.14)",
            }}
            whileTap={{ scale: 0.95 }}
            aria-label="Scroll back to top"
            title="Scroll back to top"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              height: 44,
              minWidth: 44,
              paddingLeft: isTopHovered ? 16 : 12,
              paddingRight: isTopHovered ? 16 : 12,
              borderRadius: 9999,
              background: "rgba(18, 18, 22, 0.78)",
              border: "1px solid rgba(203, 239, 108, 0.42)",
              color: "#CBEF6C",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: 700,
              transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
              cursor: "pointer",
            }}
          >
            <span aria-hidden="true">↑</span>
            <AnimatePresence>
              {isTopHovered && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  style={{
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    color: "#CBEF6C",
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
