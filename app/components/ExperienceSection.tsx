"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

const experiences = [
  {
    id: "exp-sharp",
    index: "01",
    company: "PT Sharp Electronics Indonesia",
    location: "Karawang, West Java",
    role: "Production Engineering Intern",
    period: "Nov 2025 – Feb 2026",
    yearBadge: "2025–2026",
    duration: "4 Months",
    type: "Internship & Thesis",
    metric: "22 PLCs",
    metricLabel: "Integrated over TCP/IP SLMP",
    accentColor: "#F49B8B",
    accentBg: "rgba(244, 155, 139, 0.12)",
    accentBorder: "rgba(244, 155, 139, 0.36)",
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
    index: "02",
    company: "PT Petrokimia Gresik",
    location: "Gresik, East Java",
    role: "Instrumentation Maintenance Engineering Intern",
    period: "May 2025 – Aug 2025",
    yearBadge: "2025",
    duration: "4 Months",
    type: "Internship",
    metric: "-15%",
    metricLabel: "Estimated instrument downtime",
    accentColor: "#7CE8FF",
    accentBg: "rgba(124, 232, 255, 0.1)",
    accentBorder: "rgba(124, 232, 255, 0.34)",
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
    <section
      id="experience"
      className="bg-experience"
      style={{ paddingTop: "6.5rem", paddingBottom: "6.5rem", position: "relative" }}
    >
      {/* Top divider */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(244, 155, 139, 0.38), transparent)",
        }}
      />

      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "4.5rem" }}
        >
          <span
            className="font-condensed"
            style={{
              display: "inline-block",
              color: "#F49B8B",
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: "0.65rem",
            }}
          >
            Career Journey
          </span>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              fontWeight: 800,
              color: "#F5F5F7",
              lineHeight: 1.12,
            }}
          >
            Professional <span style={{ color: "#F49B8B" }}>Experience</span>
          </h2>
          <p
            style={{
              color: "rgba(245, 245, 247, 0.62)",
              marginTop: "0.75rem",
              fontSize: "0.92rem",
              maxWidth: "36rem",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Industrial internship roles building automation, AI monitoring, and control system pipelines.
          </p>
        </motion.div>

        {/* Timeline Container */}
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
              background:
                "linear-gradient(to bottom, rgba(244,155,139,0.55), rgba(124,232,255,0.35), rgba(255,255,255,0.06))",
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
                  <div
                    className="hidden md:grid"
                    style={{ gridTemplateColumns: "1fr 40px 1fr", gap: "2.5rem", alignItems: "center" }}
                  >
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
                        transition={{ delay: 0.2, type: "spring", stiffness: 240 }}
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: "50%",
                          background: exp.accentColor,
                          boxShadow: `0 0 16px ${exp.accentColor}`,
                          border: "3px solid #141213",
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

                  {/* Mobile Layout */}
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

function ExperienceCard({ exp, idx }: { exp: (typeof experiences)[0]; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: "relative" }}
    >
      {/* Subtle Aura Rim Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "-5px",
          borderRadius: "1.45rem",
          background: `radial-gradient(circle at 20% 0%, ${exp.accentColor}38, transparent 70%)`,
          filter: "blur(16px)",
          opacity: 0.65,
          pointerEvents: "none",
        }}
      />

      <TiltCard
        maxTilt={4}
        glowColor={`${exp.accentColor}35`}
        style={{
          position: "relative",
          background: "#151316",
          border: `1px solid ${exp.accentBorder}`,
          borderRadius: "1.3rem",
          overflow: "hidden",
          padding: "1.6rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.05rem",
          boxShadow: "0 20px 44px -16px rgba(0, 0, 0, 0.7)",
        }}
      >
        {/* Top Row: Index + Role & Company */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem" }}>
          <div>
            <h3
              className="font-display"
              style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "1.15rem", lineHeight: 1.25 }}
            >
              {exp.role}
            </h3>
            <div style={{ color: exp.accentColor, fontSize: "0.84rem", fontWeight: 600, marginTop: 4 }}>
              {exp.company}
            </div>
          </div>
          <span
            className="font-condensed"
            style={{
              color: exp.accentColor,
              background: exp.accentBg,
              border: `1px solid ${exp.accentBorder}`,
              fontSize: "0.85rem",
              fontWeight: 800,
              padding: "3px 10px",
              borderRadius: "0.6rem",
              flexShrink: 0,
            }}
          >
            {exp.index}
          </span>
        </div>

        {/* Main Description */}
        <p style={{ color: "rgba(245, 245, 247, 0.72)", fontSize: "0.84rem", lineHeight: 1.68 }}>
          {exp.description}
        </p>

        {/* Highlights List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
          {exp.highlights.map((item, hIdx) => (
            <div key={hIdx} style={{ display: "flex", gap: "0.65rem", alignItems: "flex-start" }}>
              <span
                style={{
                  color: exp.accentColor,
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  lineHeight: 1.55,
                  flexShrink: 0,
                }}
              >
                /
              </span>
              <span style={{ color: "rgba(245, 245, 247, 0.66)", fontSize: "0.8rem", lineHeight: 1.6 }}>
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Stack Deployed */}
        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            paddingTop: "0.9rem",
            marginTop: "0.2rem",
          }}
        >
          <div
            className="font-condensed"
            style={{
              color: "rgba(245, 245, 247, 0.5)",
              fontSize: "0.74rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Stack Deployed
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {exp.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  color: "rgba(245, 245, 247, 0.85)",
                  fontSize: "0.7rem",
                  padding: "3px 10px",
                  borderRadius: "9999px",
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

function ExperienceMeta({ exp, align }: { exp: (typeof experiences)[0]; align: "left" | "right" }) {
  const isRight = align === "right";
  return (
    <div
      style={{
        textAlign: isRight ? "right" : "left",
        display: "flex",
        flexDirection: "column",
        alignItems: isRight ? "flex-end" : "flex-start",
        gap: 6,
      }}
    >
      <div
        className="font-display"
        style={{
          fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
          fontWeight: 800,
          color: exp.accentColor,
          lineHeight: 1.05,
          textShadow: `0 0 24px ${exp.accentColor}30`,
        }}
      >
        {exp.metric}
      </div>
      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontSize: "0.82rem", fontWeight: 500 }}>
        {exp.metricLabel}
      </div>
      <div
        style={{
          marginTop: 8,
          color: "#F5F5F7",
          fontSize: "0.88rem",
          fontWeight: 600,
        }}
      >
        {exp.period}
      </div>
      <div style={{ color: "rgba(245, 245, 247, 0.52)", fontSize: "0.76rem" }}>
        {exp.location} · {exp.duration}
      </div>
      <span
        className="font-condensed"
        style={{
          background: exp.accentBg,
          border: `1px solid ${exp.accentBorder}`,
          color: exp.accentColor,
          fontSize: "0.72rem",
          fontWeight: 700,
          padding: "3px 12px",
          borderRadius: 9999,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginTop: 4,
        }}
      >
        {exp.type}
      </span>
    </div>
  );
}
