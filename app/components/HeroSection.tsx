"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import CvModal from "./CvModal";
import { useCanHover } from "../hooks/useCanHover";

const BoosterPack3D = dynamic(() => import("./BoosterPack3D"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        width: "100%",
        maxWidth: "390px",
        height: "clamp(380px, 52vw, 455px)",
        minHeight: "380px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "rgba(245, 245, 247, 0.45)",
        fontSize: "0.82rem",
      }}
    >
      Loading 3D pack...
    </div>
  ),
});

const heroStats = [
  { stat: "1+", label: "Year", sub: "Industry Experience", accent: "#F5F5F7" },
  { stat: "7+", label: "Projects", sub: "Systems & Web Built", accent: "#F5F5F7" },
  { stat: "4", label: "Stints", sub: "Industry Internships", accent: "#F5F5F7" },
];

export default function HeroSection() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const canHover = useCanHover();

  return (
    <section
      id="overview"
      className="bg-hero hero-section"
      style={{
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Thermal / Spectral Aura Ring & Orbs */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div
          className="aura-orb-a"
          style={{
            position: "absolute",
            top: "-10rem",
            right: "-8rem",
            width: "34rem",
            height: "34rem",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.14) 0%, rgba(79,70,229,0.06) 52%, transparent 80%)",
            filter: "blur(76px)",
          }}
        />
        <div
          className="aura-orb-b"
          style={{
            position: "absolute",
            bottom: "-10rem",
            left: "-8rem",
            width: "32rem",
            height: "32rem",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(148,163,184,0.1) 0%, rgba(99,102,241,0.08) 48%, transparent 80%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div
        className="section-container hero-grid"
        style={{ paddingTop: "2rem", paddingBottom: "2rem", position: "relative", zIndex: 1 }}
      >
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(16px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}
        >
          {/* Intro label */}
          <p
            className="font-condensed"
            style={{
              color: "rgba(245, 245, 247, 0.58)",
              fontSize: "0.86rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Hi, I am Kevin Safrisal Maulana
          </p>

          {/* Headline — Bold Extended Display */}
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(2.1rem, 3.8vw, 3.1rem)",
              fontWeight: 700,
              color: "#F5F5F7",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Bridging{" "}
            <span style={{ color: "#FFFFFF" }}>industrial</span>{" "}
            automation with{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(95deg, #FFFFFF 0%, #D4D4D8 65%, #A1A1AA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              modern web
            </span>{" "}
            engineering.
          </h1>

          {/* Sub-headline */}
          <p
            style={{
              color: "rgba(245, 245, 247, 0.72)",
              fontSize: "1.02rem",
              lineHeight: 1.72,
              maxWidth: "33rem",
            }}
          >
            PLC programming meets responsive digital interfaces and data-driven
            systems. Building intelligent solutions that bridge OT and IT worlds.
          </p>

          {/* CTA Buttons — Wrapped Solid Pill + Minimalist Outline Pill */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem" }}>
            <motion.a
              href="#freelance"
              id="view-projects-btn"
              whileHover={canHover ? { scale: 1.04, boxShadow: "0 0 26px rgba(255, 255, 255, 0.25)" } : undefined}
              whileTap={{ scale: 0.97 }}
              style={{
                background: "#FFFFFF",
                color: "#0F0F12",
                fontWeight: 700,
                padding: "13px 30px",
                borderRadius: 9999,
                textDecoration: "none",
                fontSize: "0.9rem",
                letterSpacing: "-0.01em",
                boxShadow: "0 10px 26px rgba(0, 0, 0, 0.4)",
              }}
            >
              View Projects
            </motion.a>
            <motion.button
              id="download-cv-btn"
              onClick={() => setIsCvModalOpen(true)}
              whileHover={
                canHover
                  ? {
                      scale: 1.04,
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      borderColor: "rgba(255, 255, 255, 0.55)",
                    }
                  : undefined
              }
              whileTap={{ scale: 0.97 }}
              style={{
                border: "1px solid rgba(255, 255, 255, 0.26)",
                color: "#F5F5F7",
                fontWeight: 600,
                padding: "13px 30px",
                borderRadius: 9999,
                fontSize: "0.9rem",
                background: "rgba(255, 255, 255, 0.04)",
                cursor: "pointer",
              }}
            >
              View CV
            </motion.button>
          </div>

          {/* Stats Row */}
          <div className="hero-stats-grid">
            {heroStats.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.45 + i * 0.1, duration: 0.65 }}
                whileHover={canHover ? { y: -3, borderColor: `${item.accent}66` } : undefined}
                style={{
                  background: "#15151A",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "1rem",
                  padding: "14px 12px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  minWidth: 0,
                  boxShadow: "0 14px 32px -12px rgba(0,0,0,0.65)",
                  transition: "border-color 0.25s ease",
                }}
              >
                <span
                  className="font-display"
                  style={{
                    fontWeight: 800,
                    fontSize: "clamp(1.45rem, 4.5vw, 2rem)",
                    color: item.accent,
                    lineHeight: 1,
                    textShadow: `0 0 22px ${item.accent}33`,
                  }}
                >
                  {item.stat}
                </span>
                <span
                  style={{
                    color: "#F5F5F7",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    marginTop: 6,
                  }}
                >
                  {item.label}
                </span>
                <span style={{ color: "rgba(245, 245, 247, 0.48)", fontSize: "0.66rem" }}>
                  {item.sub}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column — Interactive 3D Trading Card Booster Pack */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <BoosterPack3D />
        </motion.div>
      </div>

      <CvModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </section>
  );
}
