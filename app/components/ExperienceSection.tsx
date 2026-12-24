"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TiltCard from "./TiltCard";

const experiences = [
  {
    id: "exp-bni",
    index: "01",
    company: "PT Bank Negara Indonesia",
    location: "Central Jakarta",
    role: "IT Strategy & Architecture (IT Project Manager Intern)",
    period: "Sep 2026 – Present",
    yearBadge: "2026–Present",
    duration: "Maganghub by KEMNAKER RI",
    type: "IT PM Intern",
    metric: "6–11 Wks",
    metricLabel: "Accelerated time-to-market",
    accentColor: "#F5F5F7",
    accentBg: "rgba(255, 255, 255, 0.06)",
    accentBorder: "rgba(255, 255, 255, 0.14)",
    tags: ["Jira", "Redmine", "Remedy", "SDLC Governance", "Critical Path", "GitLab", "REST/SOA API", "Excel Modelling"],
    description:
      "Governed master schedules, end-to-end SDLC, and large-scale API & database release readiness across BNIdirect Supply Chain (FSCM) Release 3.",
    highlights: [
      "Governed a 241-working-day master schedule and testing plan for 8,904 test cases (10 testers) across BNIdirect Supply Chain apps (FSCM) Release 3 using Jira and Excel critical path models.",
      "Coordinated end-to-end SDLC across 4 parallel development streams and 10+ divisions, verifying GitLab code sign-offs, Delivery Forms (DF), and microservices readiness to accelerate time-to-market by 6 to 11 weeks.",
      "Collaborated with developers and QA team to triage production incidents, coordinate query optimization in Pre-Production environments (reducing response latency to <30s), and manage controlled rollback/re-promotion workflows.",
      "Aligned technical specifications and validation workflows for REST/SOA API integrations and large-scale database migrations (239,000+ records), resolving 14–15 data discrepancies ahead of year-end change freezes.",
    ],
  },
  {
    id: "exp-sharp",
    index: "02",
    company: "PT SHARP Electronics Indonesia",
    location: "Karawang, West Java",
    role: "Production Engineering Intern",
    period: "Nov 2025 – Feb 2026",
    yearBadge: "2025–2026",
    duration: "4 Months",
    type: "Internship & Final Project",
    metric: "22 PLCs",
    metricLabel: "Integrated over TCP protocols",
    accentColor: "#F5F5F7",
    accentBg: "rgba(255, 255, 255, 0.06)",
    accentBorder: "rgba(255, 255, 255, 0.14)",
    tags: ["Python", "Docker", "Deep Learning", "LSTM Autoencoders", "Node-RED", ".NET Framework", "SQL", "Mitsubishi PLC", "IIoT"],
    description:
      "Engineered industrial AI quality prediction systems and real-time production monitoring dashboards across 22 factory PLCs and HMIs for PT SHARP Electronics Indonesia.",
    highlights: [
      "Developed a Quality Prediction System based on Torque Profiles Analysis at Auto Bellow Machine using Deep Learning (LSTM Autoencoders) Method (Final Project).",
      "Engineered a Centralized Production Monitoring System dashboard using Node-RED, .NET Framework, and SQL databases for real-time visualization of manufacturing operations.",
      "Integrated 22 PLCs and HMIs across multiple workstations utilizing TCP-based communication protocols for centralized monitoring data transmission.",
      "Established robust Industrial IoT data pipelines to interface Mitsubishi PLCs with the web platform, ensuring reliable data streaming of key process parameters.",
    ],
  },
  {
    id: "exp-petrokimia",
    index: "03",
    company: "PT Petrokimia Gresik",
    location: "Gresik, East Java",
    role: "Instrumentation Maintenance Engineering Intern",
    period: "May 2025 – Aug 2025",
    yearBadge: "2025",
    duration: "4 Months",
    type: "Internship",
    metric: "-15%",
    metricLabel: "Estimated instrument downtime",
    accentColor: "#F5F5F7",
    accentBg: "rgba(255, 255, 255, 0.06)",
    accentBorder: "rgba(255, 255, 255, 0.14)",
    tags: ["DCS", "HMI", "Instrumentation", "PFD", "Control System", "Maintenance"],
    description:
      "Hands-on field instrumentation troubleshooting, DCS monitoring, and control system PFD design for strategic steam turbine retrofits at PT Petrokimia Gresik.",
    highlights: [
      "Analyzed control system performance by monitoring DCS and HMI data to identify operational anomalies and support system optimization efforts.",
      "Supported field technicians in calibration, troubleshooting, and preventive maintenance of critical process instruments (e.g., transmitters, control valves).",
      "Designed control system architecture and Process Flow Diagram (PFD) for a strategic steam turbine retrofit project, migrating from conventional control to a modern DCS.",
      "Defined technical specifications and integration workflows for critical new components, reducing downtime of critical instruments by an estimated 15%.",
    ],
  },
  {
    id: "exp-pertamina",
    index: "04",
    company: "PT Pertamina Trans Kontinental",
    location: "Semarang, Central Java",
    role: "Research Engineering Intern — ARSY B Mark II",
    period: "Aug 2023 – Nov 2023",
    yearBadge: "2023",
    duration: "4 Months",
    type: "Research Internship",
    metric: "-40%",
    metricLabel: "Remote controller weight reduction",
    accentColor: "#F5F5F7",
    accentBg: "rgba(255, 255, 255, 0.06)",
    accentBorder: "rgba(255, 255, 255, 0.14)",
    tags: ["3D Printing", "Computer Vision", "Embedded Systems", "RC Systems", "Return-to-Home"],
    description:
      "Redesigned the ARSY B Mark II remote-controlled buoy controller, integrated real-time vision navigation, and engineered automated return-to-home recovery protocols.",
    highlights: [
      "Product redesign and manufacturing of a feature-upgraded remote controller using 3D printing technology, improving ergonomic usability and reducing overall weight by 40%.",
      "Executed comprehensive maintenance and system troubleshooting on the ARSY B MARK II's hull and propulsion mechanisms for maximum operational readiness.",
      "Integrated an advanced vision camera system into the remote-controlled buoy, enhancing real-time monitoring capabilities and enabling more precise navigation control.",
      "Engineered and implemented an automated \"return-to-home\" feature, significantly improving operational efficiency and ensuring secure recovery protocols.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-experience section-pad"
      style={{ position: "relative" }}
    >
      {/* Top divider */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.14), transparent)",
        }}
      />

      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "4.5rem" }}
        >
          <span
            className="font-condensed"
            style={{
              display: "inline-block",
              color: "rgba(245, 245, 247, 0.55)",
              fontSize: "0.82rem",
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
            Professional <span style={{ color: "rgba(245, 245, 247, 0.55)" }}>Experience</span>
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
            Industry roles spanning IT project management &amp; SDLC governance, industrial automation, IIoT monitoring, and marine robotics.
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
                "linear-gradient(to bottom, rgba(255,255,255,0.26), rgba(255,255,255,0.12), rgba(255,255,255,0.03))",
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
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          background: idx === 0 ? "#CBEF6C" : "#F5F5F7",
                          boxShadow:
                            idx === 0
                              ? "0 0 14px rgba(203,239,108,0.55)"
                              : "0 0 10px rgba(255,255,255,0.28)",
                          border: "3px solid #101014",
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
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
      data-snow
      style={{ position: "relative", borderRadius: "1.3rem" }}
    >
      {/* Subtle Aura Rim Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "-5px",
          borderRadius: "1.45rem",
          background: "radial-gradient(circle at 20% 0%, rgba(99, 102, 241, 0.16), transparent 70%)",
          filter: "blur(18px)",
          opacity: 0.55,
          pointerEvents: "none",
        }}
      />

      <TiltCard
        maxTilt={4}
        glowColor={`${exp.accentColor}35`}
        style={{
          position: "relative",
          background: "#141418",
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
            <div style={{ color: "rgba(245, 245, 247, 0.65)", fontSize: "0.84rem", fontWeight: 600, marginTop: 4 }}>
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

        {/* Expand / Collapse Toggle Button */}
        <div>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              padding: "6px 13px",
              borderRadius: "9999px",
              background: expanded ? exp.accentBg : "rgba(255, 255, 255, 0.04)",
              border: `1px solid ${expanded ? exp.accentBorder : "rgba(255, 255, 255, 0.14)"}`,
              color: expanded ? exp.accentColor : "rgba(245, 245, 247, 0.82)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.02em",
              cursor: "pointer",
              transition: "background 0.2s ease, border-color 0.2s ease, color 0.2s ease",
            }}
          >
            <span>{expanded ? "Hide Details" : "View Details"}</span>
            <motion.svg
              aria-hidden="true"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <polyline points="6 9 12 15 18 9" />
            </motion.svg>
          </button>
        </div>

        {/* Collapsible Description & Highlights */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="exp-details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem", paddingTop: "0.1rem" }}>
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
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
      <div className="hidden md:block">
        <div
          className="font-display"
          style={{
            fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: 1.05,
            textShadow: "0 0 20px rgba(255, 255, 255, 0.12)",
          }}
        >
          {exp.metric}
        </div>
        <div style={{ color: "rgba(245, 245, 247, 0.72)", fontSize: "0.82rem", fontWeight: 500, marginTop: 6 }}>
          {exp.metricLabel}
        </div>
      </div>
      <div
        className="mt-0 md:mt-2"
        style={{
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
