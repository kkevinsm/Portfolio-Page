"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

const experiences = [
  {
    id: "exp-sharp",
    company: "PT Sharp Electronics Indonesia",
    location: "Karawang, West Java",
    role: "Production Engineering Intern",
    period: "Nov 2025 – Feb 2026",
    duration: "4 Months",
    type: "Internship & Thesis",
    accentColor: "#4987A4",
    accentBg: "rgba(73,135,164,0.15)",
    accentBorder: "rgba(73,135,164,0.3)",
    tags: ["Deep Learning", "LSTM", "Node-RED", ".NET", "Mitsubishi PLC", "IIoT"],
    description:
      "Engineered industrial AI prediction systems and real-time production monitoring platforms across 22 factory PLCs and HMIs for PT Sharp Electronics Indonesia.",
    highlights: [
      "Developed a Quality Prediction System based on Auto Bellow Machine torque profiles using LSTM Autoencoders.",
      "Built a Centralized Production Monitoring dashboard with Node-RED and .NET Framework for real-time visualization.",
      "Integrated 22 PLCs & HMIs over TCP/IP SLMP protocol for continuous factory floor data acquisition.",
      "Established IIoT data pipelines interfacing Mitsubishi FX-Series PLCs directly to modern web interfaces.",
    ],
  },
  {
    id: "exp-petrokimia",
    company: "PT Petrokimia Gresik",
    location: "Gresik, East Java",
    role: "Instrumentation Maintenance Engineering Intern",
    period: "May 2025 – Aug 2025",
    duration: "4 Months",
    type: "Internship",
    accentColor: "#20a896",
    accentBg: "rgba(32,168,150,0.12)",
    accentBorder: "rgba(32,168,150,0.28)",
    tags: ["DCS", "HMI", "Instrumentation", "PFD", "Control System", "Maintenance"],
    description:
      "Hands-on field instrumentation troubleshooting, DCS monitoring, and control system PFD design for strategic turbine retrofits at PT Petrokimia Gresik.",
    highlights: [
      "Monitored DCS and HMI process telemetry to analyze control loops and detect operational anomalies.",
      "Supported field technicians with transmitter calibration, control valve troubleshooting, and preventive maintenance.",
      "Designed control system architecture & Process Flow Diagrams (PFD) for a strategic steam turbine DCS retrofit.",
      "Defined component integration specifications, reducing critical instrument downtime by an estimated 15%.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-experience" style={{ paddingTop: "6rem", paddingBottom: "6rem", position: "relative" }}>
      {/* Top divider */}
      <div
        style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 1,
          background: "linear-gradient(to right, transparent, rgba(73,135,164,0.4), transparent)",
        }}
      />

      <div className="section-container">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(16px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "4.5rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
            <span style={{ color: "#4987A4", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Career Journey
            </span>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
          </div>
          <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "white", lineHeight: 1.3 }}>
            Professional{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Experience
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", marginTop: "0.5rem", fontSize: "0.875rem" }}>
            Industrial internship roles building automation, AI monitoring, and control system pipelines.
          </p>
        </motion.div>

        {/* ── Timeline Container ── */}
        <div style={{ position: "relative", maxWidth: "68rem", margin: "0 auto" }}>
          {/* Central Vertical Timeline Line (Desktop) */}
          <div
            className="hidden md:block"
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: 2,
              transform: "translateX(-50%)",
              background: "linear-gradient(to bottom, rgba(73,135,164,0.6), rgba(73,135,164,0.1))",
              borderRadius: 2,
              zIndex: 1,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={exp.id} id={exp.id} style={{ position: "relative" }}>
                  {/* Desktop Alternating 3-Column Grid */}
                  <div className="hidden md:grid" style={{ gridTemplateColumns: "1fr 40px 1fr", gap: "2.5rem", alignItems: "center" }}>
                    
                    {/* Left Column */}
                    <div>
                      {isEven ? (
                        <ExperienceCard exp={exp} idx={idx} />
                      ) : (
                        <ExperienceMeta exp={exp} align="right" />
                      )}
                    </div>

                    {/* Center Node */}
                    <div style={{ display: "flex", justifyContent: "center", zIndex: 2, position: "relative" }}>
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 250 }}
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: 2,
                          background: exp.accentColor,
                          boxShadow: `0 0 12px ${exp.accentColor}`,
                          border: "2px solid rgba(15, 37, 53, 1)",
                        }}
                      />
                    </div>

                    {/* Right Column */}
                    <div>
                      {isEven ? (
                        <ExperienceMeta exp={exp} align="left" />
                      ) : (
                        <ExperienceCard exp={exp} idx={idx} />
                      )}
                    </div>

                  </div>

                  {/* Mobile Layout (Collapsed Single Column) */}
                  <div className="block md:hidden">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
                    >
                      <ExperienceMeta exp={exp} align="left" />
                      <ExperienceCard exp={exp} idx={idx} />
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Experience Card Sub-Component ──────────────────────────
function ExperienceCard({ exp, idx }: { exp: typeof experiences[0]; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard
        maxTilt={4}
        glowColor={`${exp.accentColor}35`}
        style={{
          background: "rgba(255, 255, 255, 0.035)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: "1.1rem",
          overflow: "hidden",
          padding: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        {/* Top Accent Strip */}
        <div style={{ height: 3, margin: "-1.5rem -1.5rem 0 -1.5rem", background: `linear-gradient(to right, ${exp.accentColor}60, transparent)` }} />

        {/* Role & Company Header */}
        <div>
          <h3 style={{ color: "#ffffff", fontWeight: 700, fontSize: "1.1rem", lineHeight: 1.3 }}>
            {exp.role}
          </h3>
          <div style={{ color: exp.accentColor, fontSize: "0.78rem", fontWeight: 600, marginTop: 4 }}>
            {exp.company}
          </div>
        </div>

        {/* Main Description */}
        <p style={{ color: "rgba(255, 255, 255, 0.65)", fontSize: "0.825rem", lineHeight: 1.65 }}>
          {exp.description}
        </p>

        {/* Highlights List with Slash bullets */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
          {exp.highlights.map((item, hIdx) => (
            <div key={hIdx} style={{ display: "flex", gap: "0.6rem", alignItems: "flex-start" }}>
              <span style={{ color: exp.accentColor, fontWeight: 700, fontSize: "0.85rem", lineHeight: 1.5, flexShrink: 0 }}>
                /
              </span>
              <span style={{ color: "rgba(255, 255, 255, 0.58)", fontSize: "0.78rem", lineHeight: 1.6 }}>
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Stack Deployed Section */}
        <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)", paddingTop: "0.85rem", marginTop: "0.2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <span style={{ color: exp.accentColor, fontWeight: 700, fontSize: "0.75rem" }}>&lt;/&gt;</span>
            <span style={{ color: "rgba(255, 255, 255, 0.45)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Stack Deployed
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {exp.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  color: "rgba(255, 255, 255, 0.8)",
                  fontSize: "0.68rem",
                  padding: "3px 9px",
                  borderRadius: "0.35rem",
                  fontWeight: 500,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

// ── Experience Meta Sub-Component (Date & Location) ────────
function ExperienceMeta({ exp, align }: { exp: typeof experiences[0]; align: "left" | "right" }) {
  return (
    <div style={{ textAlign: align === "right" ? "right" : "left", display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, justifyContent: align === "right" ? "flex-end" : "flex-start" }}>
        <span style={{ fontSize: "0.85rem" }}>📅</span>
        <span style={{ color: "rgba(255, 255, 255, 0.85)", fontSize: "0.85rem", fontWeight: 600 }}>
          {exp.period}
        </span>
      </div>
      <div style={{ color: "rgba(255, 255, 255, 0.45)", fontSize: "0.72rem" }}>
        {exp.location}
      </div>
      <div>
        <span style={{ background: exp.accentBg, border: `1px solid ${exp.accentBorder}`, color: exp.accentColor, fontSize: "0.65rem", fontWeight: 600, padding: "2px 8px", borderRadius: 9999, textTransform: "uppercase", letterSpacing: "0.05em", display: "inline-block", marginTop: 4 }}>
          {exp.type}
        </span>
      </div>
    </div>
  );
}
