"use client";

import { useState } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";
import { useCanHover } from "../hooks/useCanHover";

export default function Footer() {
  const year = new Date().getFullYear();
  const [isTopHovered, setIsTopHovered] = useState(false);
  const canHover = useCanHover();

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsTopHovered(false);
    const start = window.scrollY;
    if (start <= 0) return;
    animate(start, 0, {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        window.scrollTo({ top: latest, behavior: "instant" });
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
            "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.14), transparent)",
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
                Kevin Safrisal <span style={{ color: "rgba(245, 245, 247, 0.55)", fontWeight: 600 }}>Maulana</span>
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
          </div>

          {/* Col 2: Location & Availability */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            <span
              className="font-condensed"
              style={{
                color: "rgba(245, 245, 247, 0.65)",
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
              }}
            >
              Location &amp; Status
            </span>
            <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.84rem" }}>
              Jakarta, Indonesia
            </p>

            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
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
              <span style={{ color: "rgba(245, 245, 247, 0.85)", fontSize: "0.75rem", fontWeight: 600 }}>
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
          <p style={{ color: "rgba(245, 245, 247, 0.62)", fontSize: "0.76rem" }}>
            © {year} Kevin Safrisal Maulana. All rights reserved.
          </p>

          <motion.a
            href="#overview"
            onClick={handleScrollToTop}
            onPointerEnter={(e) => {
              if (canHover && e.pointerType === "mouse") setIsTopHovered(true);
            }}
            onPointerLeave={() => setIsTopHovered(false)}
            whileHover={
              canHover
                ? {
                    scale: 1.05,
                    borderColor: "rgba(255, 255, 255, 0.55)",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  }
                : undefined
            }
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
              paddingLeft: canHover && isTopHovered ? 16 : 12,
              paddingRight: canHover && isTopHovered ? 16 : 12,
              borderRadius: 9999,
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.22)",
              color: "#F5F5F7",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: 700,
              transition: "padding 0.22s ease, border-color 0.2s ease, background-color 0.2s ease",
              cursor: "pointer",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            <span aria-hidden="true">↑</span>
            <AnimatePresence>
              {canHover && isTopHovered && (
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
                    color: "#F5F5F7",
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
