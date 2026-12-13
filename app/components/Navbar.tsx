"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, animate, useScroll, useSpring } from "framer-motion";
import { useCanHover } from "../hooks/useCanHover";

const navLinks = [
  { label: "Education", href: "#education", accent: "#CBEF6C", isRoute: false },
  { label: "Experience", href: "#experience", accent: "#CBEF6C", isRoute: false },
  { label: "Freelance", href: "#freelance", accent: "#CBEF6C", isRoute: false },
  { label: "Skills", href: "#skills", accent: "#CBEF6C", isRoute: false },
  { label: "GitHub", href: "#github", accent: "#CBEF6C", isRoute: false },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const canHover = useCanHover();

  const [scrolled, setScrolled] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const scrollAnimRef = useRef<ReturnType<typeof animate> | null>(null);
  const lastScrollYRef = useRef(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);

      // Dynamic Island scroll-direction logic (with iOS rubber-band guard)
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const isAtTop = currentY <= 48;
      const isBounceBottom = maxScroll > 0 && currentY >= maxScroll - 8;
      const delta = currentY - lastScrollYRef.current;

      if (isAtTop) {
        setIsCompact(false);
        lastScrollYRef.current = currentY;
      } else if (!isBounceBottom && Math.abs(delta) > 8) {
        if (delta > 0 && currentY > 88) {
          setIsCompact(true);
        } else if (delta < 0) {
          setIsCompact(false);
        }
        lastScrollYRef.current = currentY;
      }

      if (!isHome) {
        setActiveSection(pathname);
        return;
      }

      const scrollOffset = currentY + 220;
      let current = "";
      for (const link of navLinks) {
        if (link.isRoute) continue;
        const id = link.href.replace("#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    const handleResize = () => setIsMobile(window.innerWidth < 920);

    handleScroll();
    handleResize();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      scrollAnimRef.current?.stop();
    };
  }, [isHome, pathname]);

  const getTargetScrollY = (target: HTMLElement) => {
    const scrollMarginTop =
      parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const rawY = target.getBoundingClientRect().top + window.scrollY - scrollMarginTop;
    return Math.min(maxScroll, Math.max(0, rawY));
  };

  const smoothScrollTo = (targetY: number, targetEl?: HTMLElement) => {
    scrollAnimRef.current?.stop();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
      return;
    }

    const start = window.scrollY;
    scrollAnimRef.current = animate(start, targetY, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        window.scrollTo({ top: latest, behavior: "instant" as ScrollBehavior });
      },
      onComplete: () => {
        if (targetEl) {
          const finalY = getTargetScrollY(targetEl);
          if (Math.abs(window.scrollY - finalY) > 2) {
            window.scrollTo({ top: finalY, behavior: "instant" as ScrollBehavior });
          }
        }
        scrollAnimRef.current = null;
      },
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isRoute?: boolean
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    if (isRoute) {
      if (pathname === href) {
        smoothScrollTo(0);
      } else {
        router.push(href);
      }
      return;
    }

    if (!isHome) {
      router.push(href === "#overview" || href === "#" ? "/" : `/${href}`);
      return;
    }

    if (href === "#" || href === "#overview") {
      setActiveSection("");
      smoothScrollTo(0);
      return;
    }

    setActiveSection(href);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      smoothScrollTo(getTargetScrollY(target), target);
    }
  };

  const effectiveCompact = isCompact && !mobileOpen;
  const activeLinkLabel =
    navLinks.find((l) => l.href === activeSection)?.label || "Kevin Safrisal";

  return (
    <>
      {/* Subtle Top Spectral Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          zIndex: 60,
          transformOrigin: "0% 50%",
          scaleX: smoothProgress,
          background:
            "linear-gradient(90deg, rgba(203,239,108,0.35) 0%, #CBEF6C 100%)",
          pointerEvents: "none",
        }}
      />

      <motion.header
        animate={{
          top: effectiveCompact ? "0.75rem" : "1.25rem",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 30, mass: 0.8 }}
        style={{
          position: "fixed",
          top: "1.25rem",
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.6rem",
          pointerEvents: "none",
          paddingLeft: "1rem",
          paddingRight: "1rem",
        }}
      >
        <motion.nav
          initial={{ y: -36, opacity: 0, filter: "blur(10px)" }}
          animate={{
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            maxWidth: effectiveCompact ? (isMobile ? 228 : 290) : 900,
            padding: effectiveCompact ? "0.38rem 0.65rem" : "0.55rem 1.15rem",
          }}
          transition={{
            y: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            filter: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            maxWidth: { type: "spring", stiffness: 360, damping: 30, mass: 0.8 },
            padding: { type: "spring", stiffness: 360, damping: 30, mass: 0.8 },
          }}
          whileHover={
            effectiveCompact && canHover
              ? { scale: 1.03 }
              : undefined
          }
          onClick={
            effectiveCompact
              ? () => setIsCompact(false)
              : undefined
          }
          role={effectiveCompact ? "button" : undefined}
          tabIndex={effectiveCompact ? 0 : undefined}
          aria-label={effectiveCompact ? "Expand navigation bar" : undefined}
          onKeyDown={
            effectiveCompact
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsCompact(false);
                  }
                }
              : undefined
          }
          style={{
            pointerEvents: "auto",
            width: "100%",
            maxWidth: "900px",
            borderRadius: "9999px",
            cursor: effectiveCompact ? "pointer" : "default",
            background: effectiveCompact
              ? "rgba(10, 10, 14, 0.94)"
              : scrolled
              ? "rgba(16, 16, 20, 0.88)"
              : "rgba(20, 20, 24, 0.74)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: effectiveCompact
              ? "1px solid rgba(255, 255, 255, 0.2)"
              : scrolled
              ? "1px solid rgba(255, 255, 255, 0.16)"
              : "1px solid rgba(255, 255, 255, 0.11)",
            boxShadow: effectiveCompact
              ? "0 16px 38px -10px rgba(0,0,0,0.88), 0 0 22px -6px rgba(203,239,108,0.16), inset 0 1px 0 rgba(255,255,255,0.14)"
              : scrolled
              ? "0 20px 44px -12px rgba(0,0,0,0.78), 0 0 28px -8px rgba(99,102,241,0.22), inset 0 1px 0 rgba(255,255,255,0.12)"
              : "0 14px 32px -8px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.1)",
            transition:
              "background-color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
            padding: "0.55rem 1.15rem",
            overflow: "hidden",
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {effectiveCompact ? (
              <motion.div
                key="dynamic-island-compact"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  gap: "0.55rem",
                  minHeight: 32,
                }}
              >
                {/* Compact K Badge */}
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    padding: 1.5,
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.55), rgba(165,180,252,0.35), rgba(255,255,255,0.15))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <div
                    className="font-display"
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "50%",
                      background: "#111114",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#F5F5F7",
                      fontWeight: 800,
                      fontSize: "0.75rem",
                    }}
                  >
                    K
                  </div>
                </div>

                {/* Active Section Pill / Domain */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    minWidth: 0,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#CBEF6C",
                      boxShadow: "0 0 8px rgba(203, 239, 108, 0.75)",
                      flexShrink: 0,
                    }}
                  />
                  <span
                    className="font-display"
                    style={{
                      color: "#F5F5F7",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {activeLinkLabel}
                  </span>
                </div>

                {/* Expand Hint Icon */}
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: "rgba(255, 255, 255, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(245, 245, 247, 0.75)",
                    flexShrink: 0,
                  }}
                >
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
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="dynamic-island-expanded"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  gap: "0.75rem",
                }}
              >
            {/* Logo */}
            <motion.a
              href={isHome ? "#overview" : "/"}
              onClick={(e) => handleNavClick(e, "#overview", false)}
              whileHover={canHover ? { scale: 1.03 } : undefined}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.55rem",
                textDecoration: "none",
                minWidth: 0,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  padding: 1.5,
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.55), rgba(165,180,252,0.35), rgba(255,255,255,0.15))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 0 14px rgba(99, 102, 241, 0.22)",
                }}
              >
                <div
                  className="font-display"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    background: "#111114",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#F5F5F7",
                    fontWeight: 800,
                    fontSize: "0.85rem",
                  }}
                >
                  K
                </div>
              </div>
              <span
                className="font-display"
                style={{
                  color: "#F5F5F7",
                  fontWeight: 700,
                  fontSize: "clamp(0.84rem, 3.2vw, 0.95rem)",
                  letterSpacing: "-0.02em",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                Kevin Safrisal <span style={{ color: "rgba(245, 245, 247, 0.58)", fontWeight: 600 }}>Maulana</span>
              </span>
            </motion.a>

            {/* Center Nav Links (Desktop) with Sliding Spring Pill */}
            {!isMobile && (
              <div
                onMouseLeave={() => setHoveredHref(null)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.2rem",
                  background: "rgba(255, 255, 255, 0.04)",
                  padding: "4px 6px",
                  borderRadius: 9999,
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  position: "relative",
                }}
              >
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href;
                  const isHovered = hoveredHref === link.href;
                  const resolvedHref = !link.isRoute && !isHome ? `/${link.href}` : link.href;
                  return (
                    <a
                      key={link.href}
                      href={resolvedHref}
                      onClick={(e) => handleNavClick(e, link.href, link.isRoute)}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      style={{
                        position: "relative",
                        color: isActive
                          ? link.accent
                          : isHovered
                          ? "#F5F5F7"
                          : "rgba(245, 245, 247, 0.72)",
                        textDecoration: "none",
                        fontSize: "0.82rem",
                        fontWeight: isActive ? 600 : 500,
                        padding: "6px 14px",
                        borderRadius: 9999,
                        transition: "color 0.2s ease",
                        zIndex: 1,
                      }}
                    >
                      {/* Smooth sliding hover pill */}
                      {isHovered && !isActive && (
                        <motion.span
                          layoutId="navbar-hover-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          style={{
                            position: "absolute",
                            inset: 0,
                            borderRadius: 9999,
                            background: "rgba(255, 255, 255, 0.06)",
                            zIndex: -1,
                          }}
                        />
                      )}

                      {/* Smooth sliding active section pill */}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                            mass: 0.75,
                          }}
                          style={{
                            position: "absolute",
                            inset: 0,
                            borderRadius: 9999,
                            background: "rgba(203, 239, 108, 0.12)",
                            border: "1px solid rgba(203, 239, 108, 0.36)",
                            boxShadow: "0 0 14px -4px rgba(203, 239, 108, 0.25)",
                            zIndex: -1,
                          }}
                        />
                      )}

                      {link.label}
                    </a>
                  );
                })}
              </div>
            )}

            {/* Right Side: Contact Button or Mobile Toggle */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
              {!isMobile && (
                <motion.a
                  href={isHome ? "#contact" : "/#contact"}
                  id="hire-me-btn"
                  onClick={(e) => handleNavClick(e, "#contact", false)}
                  whileHover={
                    canHover
                      ? {
                          scale: 1.05,
                          boxShadow: "0 0 24px rgba(203, 239, 108, 0.42)",
                        }
                      : undefined
                  }
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                  style={{
                    background: "#CBEF6C",
                    color: "#0F0F12",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    padding: "8px 20px",
                    borderRadius: 9999,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    display: "inline-block",
                    border: "1px solid rgba(203, 239, 108, 0.65)",
                    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.35)",
                  }}
                >
                  Contact Me
                </motion.a>
              )}

              {isMobile && (
                <motion.button
                  id="mobile-menu-toggle"
                  type="button"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Toggle mobile menu"
                  aria-expanded={mobileOpen}
                  whileTap={{ scale: 0.92 }}
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.24)",
                    borderRadius: 9999,
                    cursor: "pointer",
                    width: 44,
                    height: 44,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 16 }}>
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        animate={{
                          rotate: mobileOpen && i === 0 ? 45 : mobileOpen && i === 2 ? -45 : 0,
                          y: mobileOpen && i === 0 ? 6 : mobileOpen && i === 2 ? -6 : 0,
                          opacity: mobileOpen && i === 1 ? 0 : 1,
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 26 }}
                        style={{
                          display: "block",
                          height: 2,
                          background: "#F5F5F7",
                          borderRadius: 2,
                        }}
                      />
                    ))}
                  </div>
                </motion.button>
              )}
            </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* Smooth GPU-accelerated Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && isMobile && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 28, mass: 0.8 }}
              style={{
                pointerEvents: "auto",
                width: "100%",
                maxWidth: "900px",
                transformOrigin: "top center",
                background: "rgba(16, 16, 20, 0.96)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                borderRadius: "1.35rem",
                padding: "0.85rem",
                boxShadow:
                  "0 24px 48px -12px rgba(0, 0, 0, 0.85), 0 0 28px -10px rgba(99, 102, 241, 0.2)",
                willChange: "transform, opacity",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.4rem",
                }}
              >
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href;
                  const resolvedHref = !link.isRoute && !isHome ? `/${link.href}` : link.href;
                  return (
                    <motion.a
                      key={link.href}
                      href={resolvedHref}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.035, duration: 0.22 }}
                      onClick={(e) =>
                        handleNavClick(
                          e as React.MouseEvent<HTMLAnchorElement>,
                          link.href,
                          link.isRoute
                        )
                      }
                      style={{
                        color: isActive ? link.accent : "rgba(245, 245, 247, 0.85)",
                        textDecoration: "none",
                        fontSize: "0.92rem",
                        fontWeight: isActive ? 600 : 500,
                        padding: "0.75rem 0.95rem",
                        minHeight: 44,
                        display: "flex",
                        alignItems: "center",
                        borderRadius: "0.85rem",
                        background: isActive
                          ? "rgba(203, 239, 108, 0.1)"
                          : "rgba(255, 255, 255, 0.025)",
                        border: isActive
                          ? "1px solid rgba(203, 239, 108, 0.36)"
                          : "1px solid rgba(255, 255, 255, 0.06)",
                        transition: "background 0.2s",
                      }}
                    >
                      {link.label}
                    </motion.a>
                  );
                })}
                <a
                  href={isHome ? "#contact" : "/#contact"}
                  onClick={(e) =>
                    handleNavClick(e as React.MouseEvent<HTMLAnchorElement>, "#contact", false)
                  }
                  style={{
                    background: "#CBEF6C",
                    color: "#0F0F12",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    padding: "0.75rem",
                    minHeight: 44,
                    borderRadius: 9999,
                    textAlign: "center",
                    marginTop: "0.35rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 16px rgba(203, 239, 108, 0.2)",
                  }}
                >
                  Contact Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
