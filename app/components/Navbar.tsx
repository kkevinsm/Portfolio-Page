"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";

const navLinks = [
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Freelance", href: "#freelance" },
  { label: "Skills", href: "#skills" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleResize = () => setIsMobile(window.innerWidth < 768);

    handleScroll();
    handleResize();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /**
   * Smooth scroll using framer-motion animate() — drives window.scrollTo() via
   * requestAnimationFrame on every frame. Bypasses:
   *   • CSS scroll-behavior (Tailwind v4 resets, etc.)
   *   • browser prefers-reduced-motion override
   *   • scrollIntoView / window.scrollTo({ behavior:'smooth' }) quirks
   * This is the only approach guaranteed to animate in ALL environments.
   */
  const smoothScrollTo = (targetY: number) => {
    const start = window.scrollY;
    animate(start, targetY, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1], // custom ease-out cubic
      onUpdate: (latest) => {
        window.scrollTo(0, latest);
      },
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    if (href === "#" || href === "#overview") {
      smoothScrollTo(0);
      return;
    }

    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      // Land exactly at the top boundary of the target section.
      // Since each section has paddingTop (6rem / 96px), the section title
      // will be nicely framed below the floating navbar without showing any part of the previous section.
      const top = target.getBoundingClientRect().top + window.scrollY;
      smoothScrollTo(top);
    }
  };

  return (
    <header
      style={{
        position: "fixed",
        top: "1.25rem",
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        paddingLeft: "1rem",
        paddingRight: "1rem",
      }}
    >
      <motion.nav
        initial={{ y: -50, opacity: 0, filter: "blur(12px)" }}
        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          pointerEvents: "auto",
          width: "100%",
          maxWidth: "840px",
          borderRadius: mobileOpen && isMobile ? "1.5rem" : "9999px",
          background: scrolled
            ? "rgba(14, 38, 52, 0.85)"
            : "rgba(18, 47, 63, 0.72)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.18)",
          boxShadow: scrolled
            ? "0 20px 40px -10px rgba(0,0,0,0.5), 0 0 20px rgba(73,135,164,0.2), inset 0 1px 0 rgba(255,255,255,0.25)"
            : "0 12px 30px -5px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.2)",
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          padding: "0.55rem 1.25rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {/* ── Logo ── */}
          <motion.a
            href="#overview"
            onClick={(e) => handleNavClick(e, "#overview")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #4987A4 0%, #D3EBF9 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#0f2535",
                fontWeight: 800,
                fontSize: "0.85rem",
                boxShadow: "0 2px 10px rgba(73,135,164,0.4)",
              }}
            >
              K
            </div>
            <span
              style={{
                color: "white",
                fontWeight: 700,
                fontSize: "0.95rem",
                letterSpacing: "-0.01em",
                whiteSpace: "nowrap",
              }}
            >
              Kevin Safrisal <span style={{ color: "#D3EBF9" }}>Maulana</span>
            </span>
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#D3EBF9",
                display: "inline-block",
                flexShrink: 0,
              }}
            />
          </motion.a>

          {/* ── Center Nav Links (Desktop) ── */}
          {!isMobile && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.75rem",
                background: "rgba(255,255,255,0.05)",
                padding: "6px 20px",
                borderRadius: 9999,
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  whileHover={{ color: "#D3EBF9" }}
                  style={{
                    color: "rgba(255,255,255,0.75)",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    position: "relative",
                    transition: "color 0.2s ease",
                  }}
                >
                  {link.label}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      position: "absolute",
                      bottom: -3,
                      left: 0,
                      right: 0,
                      height: 2,
                      borderRadius: 1,
                      background: "linear-gradient(90deg, #4987A4, #D3EBF9)",
                      transformOrigin: "center",
                    }}
                  />
                </motion.a>
              ))}
            </div>
          )}

          {/* ── Right Side: Contact Button or Mobile Toggle ── */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
            {!isMobile && (
              <motion.a
                href="#contact"
                id="hire-me-btn"
                onClick={(e) => handleNavClick(e, "#contact")}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 25px rgba(73,135,164,0.7)",
                }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: "linear-gradient(135deg, #4987A4 0%, #3a6f87 100%)",
                  color: "white",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  padding: "8px 20px",
                  borderRadius: 9999,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  display: "inline-block",
                  border: "1px solid rgba(255,255,255,0.25)",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                }}
              >
                Contact Me
              </motion.a>
            )}

            {isMobile && (
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle mobile menu"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: 9999,
                  cursor: "pointer",
                  padding: "8px 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 5,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 18 }}>
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      animate={{
                        rotate: mobileOpen && i === 0 ? 45 : mobileOpen && i === 2 ? -45 : 0,
                        y: mobileOpen && i === 0 ? 6 : mobileOpen && i === 2 ? -6 : 0,
                        opacity: mobileOpen && i === 1 ? 0 : 1,
                      }}
                      transition={{ duration: 0.2 }}
                      style={{
                        display: "block",
                        height: 2,
                        background: "#D3EBF9",
                        borderRadius: 2,
                      }}
                    />
                  ))}
                </div>
              </button>
            )}
          </div>
        </div>

        {/* ── Mobile Dropdown ── */}
        <AnimatePresence>
          {mobileOpen && isMobile && (
            <motion.div
              initial={{ opacity: 0, height: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
              exit={{ opacity: 0, height: 0, filter: "blur(10px)" }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{
                overflow: "hidden",
                borderTop: "1px solid rgba(255,255,255,0.1)",
                marginTop: "0.65rem",
                paddingTop: "0.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.4rem",
                  paddingBottom: "0.5rem",
                }}
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e as React.MouseEvent<HTMLAnchorElement>, link.href)}
                    style={{
                      color: "rgba(255,255,255,0.85)",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      fontWeight: 500,
                      padding: "0.6rem 0.75rem",
                      borderRadius: "0.75rem",
                      background: "rgba(255,255,255,0.04)",
                      transition: "background 0.2s",
                    }}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e as React.MouseEvent<HTMLAnchorElement>, "#contact")}
                  style={{
                    background: "linear-gradient(135deg, #4987A4 0%, #3a6f87 100%)",
                    color: "white",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    padding: "0.75rem",
                    borderRadius: 9999,
                    textAlign: "center",
                    marginTop: "0.5rem",
                    display: "block",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                  }}
                >
                  Contact Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}

