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

export default function HeroSection() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);

  return (
    <section
      id="overview"
      className="bg-hero"
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: "6rem", paddingBottom: "4rem", position: "relative", overflow: "hidden" }}
    >
      {/* Background orbs */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: "25%",
            left: "-8rem",
            width: "24rem",
            height: "24rem",
            background: "rgba(73,135,164,0.12)",
            borderRadius: "50%",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "25%",
            right: "-8rem",
            width: "20rem",
            height: "20rem",
            background: "rgba(211,235,249,0.06)",
            borderRadius: "50%",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="section-container hero-grid" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}
        >
          {/* Greeting Badge */}
          <div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(73,135,164,0.35)",
                color: "#D3EBF9",
                fontSize: "0.85rem",
                padding: "8px 18px",
                borderRadius: 999,
                fontWeight: 500,
              }}
            >
              👋 Hi, I am Kevin Safrisal Maulana
            </span>
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 800, color: "white", lineHeight: 1.2 }}>
            Bridging{" "}
            <span style={{ color: "#D3EBF9" }}>industrial</span>{" "}
            automation with{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)",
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
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: "32rem" }}>
            PLC programming meets responsive digital interfaces and data-driven
            systems. Building intelligent solutions that bridge OT and IT worlds.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            <motion.a
              href="#projects"
              id="view-projects-btn"
              whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(73,135,164,0.5)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                background: "#4987A4",
                color: "white",
                fontWeight: 600,
                padding: "12px 28px",
                borderRadius: 999,
                textDecoration: "none",
                fontSize: "0.9rem",
              }}
            >
              View Projects
            </motion.a>
            <motion.button
              id="download-cv-btn"
              onClick={() => setIsCvModalOpen(true)}
              whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.08)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                border: "1px solid rgba(255,255,255,0.3)",
                color: "rgba(255,255,255,0.8)",
                fontWeight: 600,
                padding: "12px 28px",
                borderRadius: 999,
                fontSize: "0.9rem",
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(8px)",
                cursor: "pointer",
              }}
            >
              View CV
            </motion.button>
          </div>

          {/* Stats Row */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "0.5rem" }}>
            {[
              { stat: "3+", label: "Years", sub: "Academic & Hands-on" },
              { stat: "5+", label: "Projects", sub: "Projects Built" },
              { stat: "2", label: "Stints", sub: "Industry Experience" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.7 }}
                whileHover={{ scale: 1.05 }}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "1rem",
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  minWidth: "100px",
                }}
              >
                <span
                  style={{
                    fontWeight: 800,
                    fontSize: "1.8rem",
                    color: "#D3EBF9",
                    lineHeight: 1,
                  }}
                >
                  {item.stat}
                </span>
                <span style={{ color: "#D3EBF9", fontSize: "0.7rem", fontWeight: 600, marginTop: 4 }}>
                  {item.label}
                </span>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.65rem", textAlign: "center" }}>
                  {item.sub}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column — Code Editor */}
        <motion.div
          initial={{ opacity: 0, x: 40, filter: "blur(20px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <div
            style={{
              background: "rgba(10,25,35,0.8)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "1rem",
              overflow: "hidden",
              boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
            }}
          >
            {/* Editor Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 16px",
                background: "rgba(255,255,255,0.04)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(255,96,86,0.8)", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(255,189,46,0.8)", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(39,201,63,0.8)", display: "inline-block" }} />
              <span style={{ marginLeft: 12, color: "rgba(255,255,255,0.35)", fontSize: "0.72rem", fontFamily: "monospace" }}>
                lstm_autoencoder.py
              </span>
              <div style={{ marginLeft: "auto", display: "flex", gap: 12, color: "rgba(255,255,255,0.25)", fontSize: "0.7rem" }}>
                <span>Python</span>
                <span>PyTorch</span>
              </div>
            </div>

            {/* Code Content */}
            <div style={{ padding: "16px 20px", fontFamily: "monospace", fontSize: "0.72rem", lineHeight: 1.7, overflowX: "auto" }}>
              {codeLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.04, duration: 0.25 }}
                  style={{ display: "flex" }}
                >
                  <span style={{ color: "rgba(255,255,255,0.18)", userSelect: "none", width: 28, flexShrink: 0, textAlign: "right", paddingRight: 12 }}>
                    {line.type !== "blank" ? i + 1 : ""}
                  </span>
                  {line.type === "blank" && <span>&nbsp;</span>}
                  {line.type === "comment" && (
                    <span style={{ color: "#546e7a" }}>{line.content}</span>
                  )}
                  {line.type === "keyword" && (
                    <span>
                      <span style={{ color: "#c792ea" }}>{line.content}</span>
                      <span style={{ color: "rgba(255,255,255,0.75)" }}>{line.rest}</span>
                    </span>
                  )}
                  {line.type === "class" && (
                    <span>
                      <span style={{ color: "#c792ea" }}>{line.content}</span>
                      <span style={{ color: "#ffcb6b" }}>{line.name}</span>
                      <span style={{ color: "rgba(255,255,255,0.75)" }}>{line.rest}</span>
                    </span>
                  )}
                  {line.type === "indent" && (
                    <span>
                      <span style={{ color: "rgba(255,255,255,0.75)" }}>{line.content}</span>
                      <span style={{ color: "#82aaff" }}>{line.func}</span>
                      <span style={{ color: "rgba(255,255,255,0.5)" }}>{line.rest}</span>
                    </span>
                  )}
                  {line.type === "indent2" && (
                    <span>
                      {line.comment ? (
                        <>
                          <span style={{ color: "rgba(255,255,255,0.65)" }}>{line.content}</span>
                          <span style={{ color: "#546e7a" }}>{line.comment}</span>
                        </>
                      ) : (
                        <span style={{ color: "rgba(255,255,255,0.65)" }}>{line.content}</span>
                      )}
                    </span>
                  )}
                </motion.div>
              ))}
              {/* Blinking cursor */}
              <div style={{ display: "flex", marginTop: 4 }}>
                <span style={{ width: 28, flexShrink: 0 }} />
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  style={{ width: 8, height: 16, background: "rgba(211,235,249,0.6)", borderRadius: 2 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <CvModal isOpen={isCvModalOpen} onClose={() => setIsCvModalOpen(false)} />
    </section>
  );
}
