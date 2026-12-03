"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import CvModal from "./CvModal";

const codeLines = [
  { type: "comment", content: "# LSTM Autoencoder — Anomaly Detection" },
  { type: "keyword", content: "import", rest: " torch" },
  { type: "keyword", content: "from", rest: " torch.nn import LSTM, Linear, MSELoss" },
  { type: "blank" },
  { type: "class", content: "class", name: " LSTMAutoencoder", rest: "(nn.Module):" },
  { type: "indent", content: "  def ", func: "__init__", rest: "(self, input_dim, latent):" },
  { type: "indent2", content: "    self.encoder = LSTM(input_dim, latent)" },
  { type: "indent2", content: "    self.decoder = LSTM(latent, input_dim)" },
  { type: "blank" },
  { type: "indent", content: "  def ", func: "forward", rest: "(self, x):" },
  { type: "indent2", content: "    _, (h, c) = self.encoder(x)" },
  { type: "indent2", content: "    out, _ = self.decoder(h.unsqueeze(0))" },
  { type: "indent2", content: "    return out  ", comment: "# reconstruct" },
  { type: "blank" },
  { type: "comment", content: "# Training loop" },
  { type: "keyword", content: "for", rest: " epoch in range(num_epochs):" },
  { type: "indent2", content: "    loss = criterion(model(x), x)" },
  { type: "indent2", content: "    optimizer.zero_grad(); loss.backward()" },
];

const heroStats = [
  { stat: "3+", label: "Years", sub: "Academic & Hands-on", accent: "#CBEF6C" },
  { stat: "5+", label: "Projects", sub: "Systems & Web Built", accent: "#A5A1F5" },
  { stat: "2", label: "Stints", sub: "Industry Internships", accent: "#F7C46C" },
];

export default function HeroSection() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  return (
    <section
      id="overview"
      className="bg-hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "6.5rem",
        paddingBottom: "4.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Thermal / Spectral Aura Ring & Orbs */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: "-10rem",
            right: "-8rem",
            width: "34rem",
            height: "34rem",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(203,239,108,0.16) 0%, rgba(255,92,64,0.16) 38%, rgba(88,101,242,0.14) 68%, transparent 80%)",
            filter: "blur(68px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-10rem",
            left: "-8rem",
            width: "32rem",
            height: "32rem",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(124,232,255,0.16) 0%, rgba(165,161,245,0.2) 45%, rgba(203,239,108,0.08) 72%, transparent 82%)",
            filter: "blur(74px)",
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
          style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}
        >
          {/* Greeting Badge */}
          <div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "rgba(18, 18, 22, 0.82)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(203, 239, 108, 0.38)",
                color: "#CBEF6C",
                fontSize: "0.82rem",
                padding: "7px 18px",
                borderRadius: 9999,
                fontWeight: 600,
                letterSpacing: "0.01em",
                boxShadow: "0 0 24px -6px rgba(203, 239, 108, 0.28)",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#CBEF6C",
                  boxShadow: "0 0 10px #CBEF6C",
                  display: "inline-block",
                }}
              />
              Hi, I am Kevin Safrisal Maulana
            </span>
          </div>

          {/* Headline — Bold Extended Display */}
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(2.35rem, 5vw, 3.85rem)",
              fontWeight: 800,
              color: "#F5F5F7",
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
            }}
          >
            Bridging{" "}
            <span style={{ color: "#CBEF6C" }}>industrial</span>{" "}
            automation with{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(95deg, #A5A1F5 0%, #7CE8FF 52%, #CBEF6C 100%)",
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
              whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(203, 239, 108, 0.45)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: "#FFFFFF",
                color: "#121212",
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
              whileHover={{
                scale: 1.04,
                backgroundColor: "rgba(203, 239, 108, 0.12)",
                borderColor: "#CBEF6C",
              }}
              whileTap={{ scale: 0.97 }}
              style={{
                border: "1px solid rgba(203, 239, 108, 0.52)",
                color: "#CBEF6C",
                fontWeight: 600,
                padding: "13px 30px",
                borderRadius: 9999,
                fontSize: "0.9rem",
                background: "rgba(18, 18, 22, 0.72)",
                backdropFilter: "blur(8px)",
                cursor: "pointer",
              }}
            >
              View CV
            </motion.button>
          </div>

          {/* Stats Row */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem", marginTop: "0.35rem" }}>
            {heroStats.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.45 + i * 0.1, duration: 0.65 }}
                whileHover={{ y: -3, borderColor: `${item.accent}66` }}
                style={{
                  background: "rgba(18, 18, 22, 0.85)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "1.15rem",
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  minWidth: "126px",
                  boxShadow: "0 14px 32px -12px rgba(0,0,0,0.65)",
                  transition: "border-color 0.25s ease",
                }}
              >
                <span
                  className="font-display"
                  style={{
                    fontWeight: 800,
                    fontSize: "2rem",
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

        {/* Right Column — Aura-Bordered Code Card */}
        <motion.div
          initial={{ opacity: 0, x: 36, filter: "blur(16px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          style={{ position: "relative" }}
        >
          {/* Diffused Chromatic Thermal Halo behind Card */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-10px",
              borderRadius: "1.85rem",
              background:
                "linear-gradient(135deg, rgba(203,239,108,0.55) 0%, rgba(124,232,255,0.45) 32%, rgba(165,161,245,0.55) 66%, rgba(244,155,139,0.55) 100%)",
              filter: "blur(22px)",
              opacity: 0.55,
              zIndex: 0,
              pointerEvents: "none",
            }}
          />

          {/* 4-Point Y2K Chrome Sparkle Accent */}
          <svg
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            style={{
              position: "absolute",
              top: "-14px",
              right: "-10px",
              zIndex: 3,
              filter: "drop-shadow(0 0 10px rgba(124,232,255,0.65))",
              pointerEvents: "none",
            }}
          >
            <path
              d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
              fill="url(#heroSparkleGrad)"
            />
            <defs>
              <linearGradient id="heroSparkleGrad" x1="1" y1="1" x2="23" y2="23" gradientUnits="userSpaceOnUse">
                <stop stopColor="#CBEF6C" />
                <stop offset="0.5" stopColor="#7CE8FF" />
                <stop offset="1" stopColor="#A5A1F5" />
              </linearGradient>
            </defs>
          </svg>

          {/* Outer 1.5px Chromatic Rim */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              padding: "1.5px",
              borderRadius: "1.45rem",
              background:
                "linear-gradient(135deg, rgba(203,239,108,0.65), rgba(124,232,255,0.45), rgba(165,161,245,0.6), rgba(244,155,139,0.55))",
            }}
          >
            <div
              style={{
                background: "#131317",
                borderRadius: "calc(1.45rem - 1.5px)",
                overflow: "hidden",
                boxShadow: "0 28px 64px rgba(0, 0, 0, 0.72)",
              }}
            >
              {/* Editor Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "13px 18px",
                  background: "rgba(255, 255, 255, 0.03)",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#F49B8B", display: "inline-block" }} />
                <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#F7C46C", display: "inline-block" }} />
                <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#CBEF6C", display: "inline-block" }} />
                <span
                  style={{
                    marginLeft: 10,
                    color: "rgba(245, 245, 247, 0.52)",
                    fontSize: "0.74rem",
                    fontFamily: "monospace",
                  }}
                >
                  lstm_autoencoder.py
                </span>
                <div
                  className="font-condensed"
                  style={{
                    marginLeft: "auto",
                    display: "flex",
                    gap: 8,
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  <span
                    style={{
                      color: "#CBEF6C",
                      background: "rgba(203, 239, 108, 0.1)",
                      border: "1px solid rgba(203, 239, 108, 0.28)",
                      padding: "2px 8px",
                      borderRadius: 9999,
                    }}
                  >
                    PyTorch
                  </span>
                  <span
                    style={{
                      color: "#A5A1F5",
                      background: "rgba(165, 161, 245, 0.1)",
                      border: "1px solid rgba(165, 161, 245, 0.28)",
                      padding: "2px 8px",
                      borderRadius: 9999,
                    }}
                  >
                    IIoT
                  </span>
                </div>
              </div>

              {/* Code Content */}
              <div
                style={{
                  padding: "18px 22px",
                  fontFamily: "monospace",
                  fontSize: "0.74rem",
                  lineHeight: 1.75,
                  overflowX: "auto",
                }}
              >
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 + i * 0.035, duration: 0.22 }}
                    style={{ display: "flex" }}
                  >
                    <span
                      style={{
                        color: "rgba(245, 245, 247, 0.2)",
                        userSelect: "none",
                        width: 28,
                        flexShrink: 0,
                        textAlign: "right",
                        paddingRight: 12,
                      }}
                    >
                      {line.type !== "blank" ? i + 1 : ""}
                    </span>
                    {line.type === "blank" && <span>&nbsp;</span>}
                    {line.type === "comment" && (
                      <span style={{ color: "rgba(203, 239, 108, 0.55)" }}>{line.content}</span>
                    )}
                    {line.type === "keyword" && (
                      <span>
                        <span style={{ color: "#A5A1F5" }}>{line.content}</span>
                        <span style={{ color: "rgba(245, 245, 247, 0.84)" }}>{line.rest}</span>
                      </span>
                    )}
                    {line.type === "class" && (
                      <span>
                        <span style={{ color: "#A5A1F5" }}>{line.content}</span>
                        <span style={{ color: "#F7C46C" }}>{line.name}</span>
                        <span style={{ color: "rgba(245, 245, 247, 0.84)" }}>{line.rest}</span>
                      </span>
                    )}
                    {line.type === "indent" && (
                      <span>
                        <span style={{ color: "rgba(245, 245, 247, 0.8)" }}>{line.content}</span>
                        <span style={{ color: "#7CE8FF" }}>{line.func}</span>
                        <span style={{ color: "rgba(245, 245, 247, 0.55)" }}>{line.rest}</span>
                      </span>
                    )}
                    {line.type === "indent2" && (
                      <span>
                        {line.comment ? (
                          <>
                            <span style={{ color: "rgba(245, 245, 247, 0.74)" }}>{line.content}</span>
                            <span style={{ color: "rgba(244, 155, 139, 0.75)" }}>{line.comment}</span>
                          </>
                        ) : (
                          <span style={{ color: "rgba(245, 245, 247, 0.74)" }}>{line.content}</span>
                        )}
                      </span>
                    )}
                  </motion.div>
                ))}

                {/* Blinking cursor */}
                <div style={{ display: "flex", marginTop: 6 }}>
                  <span style={{ width: 28, flexShrink: 0 }} />
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    style={{
                      width: 8,
                      height: 16,
                      background: "#CBEF6C",
                      borderRadius: 2,
                      boxShadow: "0 0 8px rgba(203, 239, 108, 0.65)",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <CvModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </section>
  );
}
