"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

const education = {
  id: "edu-its",
  institution: "Institut Teknologi Sepuluh Nopember",
  shortName: "ITS",
  location: "Surabaya, East Java",
  degree: "Diploma 4 (D4) of Automation Electrical Engineering",
  gpa: "3.51",
  gpaMax: "4.00",
  period: "July 2022 – Sep 2026",
  yearSpan: "2022–2026",
  status: "Ongoing",
  highlights: [
    "Industrial Automation, PLC Programming, and SCADA Systems",
    "Machine Learning & Deep Learning for Industrial Applications",
    "Embedded Systems, Microcontroller, and IoT",
    "Thesis: Quality Prediction System Using LSTM Autoencoders",
  ],
  relevantCourses: [
    "Industrial Automation",
    "PLC & HMI",
    "Machine Learning",
    "Embedded Systems",
    "Control Systems",
    "Signal Processing",
    "Industrial IoT",
    "Digital Electronics",
  ],
};

const researchProjects = [
  {
    id: "research-arsy",
    index: "01",
    title: "Development ARSY B MK II",
    subtitle: "PT PERTAMINA Trans Kontinental (Remote Controlled Buoy)",
    accentColor: "#A5A1F5",
    accentBg: "rgba(165, 161, 245, 0.12)",
    accentBorder: "rgba(165, 161, 245, 0.34)",
    tags: ["3D Printing", "Computer Vision", "Embedded Systems", "RC Systems"],
    highlights: [
      {
        text: "Re-designed and built a more ergonomic and feature-upgraded Remote Controller using 3D printing, reducing remote controller weight by 30%.",
        badge: "-30% Weight",
      },
      { text: "Maintenance of the ARSY B MARK II's hull and propulsion mechanism." },
      { text: "Integrated a vision camera feature to facilitate more precise control." },
      { text: "Added an automatic return-to-home feature for efficient navigation." },
    ],
  },
  {
    id: "research-shms",
    index: "02",
    title: "Building Structural Health Monitoring System",
    subtitle: "Real-time structural anomaly detection & early warning platform",
    accentColor: "#7CE8FF",
    accentBg: "rgba(124, 232, 255, 0.1)",
    accentBorder: "rgba(124, 232, 255, 0.32)",
    tags: ["Laravel", "ReactJS", "Socket.IO", "3D Printing", "IoT Sensors", "Real-time"],
    highlights: [
      {
        text: "Developed a monitoring framework for collection and real-time analysis of structural data, detecting 95% of structural anomalies during initial testing.",
        badge: "95% Detection Rate",
      },
      { text: "Implemented an early warning system to notify relevant stakeholders of potential structural issues." },
      {
        text: "Developed a responsive website using Laravel, ReactJS, and Socket.IO enabling real-time monitoring with latency as low as 200 ms.",
        badge: "< 200ms Latency",
      },
      { text: "Designed custom 3D-printed enclosures for all sensors to ensure precision, functionality, and durability." },
    ],
  },
  {
    id: "research-hvac",
    index: "03",
    title: "CCTV Thermal for Automation HVAC",
    subtitle: "Heating, Ventilation, and Air Conditioning thermal control",
    accentColor: "#F7C46C",
    accentBg: "rgba(247, 196, 108, 0.1)",
    accentBorder: "rgba(247, 196, 108, 0.32)",
    tags: ["Thermal Imaging", "Computer Vision", "Web App", "HVAC", "IoT", "Energy Optimization"],
    highlights: [
      { text: "Designed a thermal imaging system for precise temperature measurement across different zones within a room." },
      {
        text: "Developed an air conditioning control system utilizing real-time temperature data, optimizing AC energy consumption by up to 20%.",
        badge: "-20% Energy",
      },
      { text: "Built a web application for real-time temperature monitoring and zone setpoint adjustments." },
    ],
  },
];

export default function EducationSection() {
  const gpaPercent = (3.51 / 4.0) * 100;

  return (
    <section
      id="education"
      className="bg-education"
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
          background: "linear-gradient(to right, transparent, rgba(165, 161, 245, 0.38), transparent)",
        }}
      />

      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "3.75rem" }}
        >
          <span
            className="font-condensed"
            style={{
              display: "inline-block",
              color: "#A5A1F5",
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: "0.65rem",
            }}
          >
            Academic Foundation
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
            Education &amp; <span style={{ color: "#A5A1F5" }}>Research</span>
          </h2>
          <p
            style={{
              color: "rgba(245, 245, 247, 0.62)",
              fontSize: "0.92rem",
              marginTop: "0.75rem",
              maxWidth: "34rem",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Automation Electrical Engineering coursework and applied campus research.
          </p>
        </motion.div>

        {/* Main Education Aura Card */}
        <motion.div
          initial={{ opacity: 0, y: 32, filter: "blur(14px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: "58rem", margin: "0 auto 4rem", position: "relative" }}
        >
          {/* Soft Lavender-Cyan Halo */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-6px",
              borderRadius: "1.65rem",
              background:
                "linear-gradient(135deg, rgba(165,161,245,0.42) 0%, rgba(124,232,255,0.28) 55%, rgba(203,239,108,0.24) 100%)",
              filter: "blur(20px)",
              opacity: 0.45,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              position: "relative",
              background: "#14131A",
              border: "1px solid rgba(165, 161, 245, 0.28)",
              borderRadius: "1.4rem",
              overflow: "hidden",
              boxShadow: "0 24px 56px -16px rgba(0, 0, 0, 0.75)",
            }}
          >
            {/* Card Header */}
            <div
              style={{
                background: "rgba(165, 161, 245, 0.08)",
                borderBottom: "1px solid rgba(165, 161, 245, 0.16)",
                padding: "1.5rem 1.75rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div
                  className="font-condensed"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "0.9rem",
                    background: "rgba(18, 18, 24, 0.9)",
                    border: "1px solid rgba(165, 161, 245, 0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontSize: "1.05rem",
                    fontWeight: 800,
                    color: "#A5A1F5",
                    letterSpacing: "0.06em",
                  }}
                >
                  {education.shortName}
                </div>
                <div>
                  <h3
                    className="font-display"
                    style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "1.12rem", lineHeight: 1.25 }}
                  >
                    {education.institution}
                  </h3>
                  <div style={{ color: "rgba(245, 245, 247, 0.58)", fontSize: "0.78rem", marginTop: 4 }}>
                    {education.location}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                <div
                  className="font-condensed"
                  style={{
                    background: "rgba(165, 161, 245, 0.14)",
                    border: "1px solid rgba(165, 161, 245, 0.4)",
                    color: "#A5A1F5",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    padding: "4px 14px",
                    borderRadius: 9999,
                    whiteSpace: "nowrap",
                  }}
                >
                  {education.period}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#CBEF6C",
                      display: "inline-block",
                    }}
                  />
                  <span style={{ color: "#CBEF6C", fontSize: "0.72rem", fontWeight: 600 }}>
                    {education.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Card Body */}
            <div style={{ padding: "1.75rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 10,
                  marginBottom: "1.5rem",
                  paddingBottom: "1.25rem",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <span style={{ color: "#F5F5F7", fontWeight: 600, fontSize: "0.98rem" }}>
                  {education.degree}
                </span>
                <span
                  className="font-display"
                  style={{ color: "rgba(165, 161, 245, 0.5)", fontWeight: 800, fontSize: "0.95rem" }}
                >
                  {education.yearSpan}
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "1.75rem",
                  alignItems: "start",
                }}
              >
                {/* Big Wrapped-style GPA Display Block */}
                <div
                  style={{
                    background: "rgba(165, 161, 245, 0.08)",
                    border: "1px solid rgba(165, 161, 245, 0.26)",
                    borderRadius: "1.1rem",
                    padding: "1.35rem 1.5rem",
                    textAlign: "left",
                  }}
                >
                  <div
                    className="font-condensed"
                    style={{
                      color: "rgba(245, 245, 247, 0.6)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: 6,
                    }}
                  >
                    Cumulative GPA
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "0.45rem" }}>
                    <span
                      className="font-display"
                      style={{
                        fontSize: "2.85rem",
                        fontWeight: 800,
                        color: "#A5A1F5",
                        lineHeight: 1,
                        textShadow: "0 0 24px rgba(165, 161, 245, 0.35)",
                      }}
                    >
                      {education.gpa}
                    </span>
                    <span style={{ color: "rgba(245, 245, 247, 0.65)", fontSize: "0.85rem", fontWeight: 600 }}>
                      / {education.gpaMax}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 5,
                      background: "rgba(255, 255, 255, 0.08)",
                      borderRadius: 9999,
                      overflow: "hidden",
                      marginTop: 14,
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${gpaPercent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
                      style={{
                        height: "100%",
                        borderRadius: 9999,
                        background: "linear-gradient(90deg, #A5A1F5 0%, #7CE8FF 100%)",
                      }}
                    />
                  </div>
                  <div style={{ color: "rgba(245, 245, 247, 0.52)", fontSize: "0.7rem", marginTop: 8 }}>
                    {gpaPercent.toFixed(0)}% of maximum scale
                  </div>
                </div>

                {/* Highlights */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                  <div
                    className="font-condensed"
                    style={{
                      color: "#A5A1F5",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: 4,
                    }}
                  >
                    Key Focus Areas
                  </div>
                  {education.highlights.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.12 + i * 0.07 }}
                      style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem" }}
                    >
                      <span
                        className="font-condensed"
                        style={{
                          color: "#A5A1F5",
                          fontWeight: 700,
                          fontSize: "0.85rem",
                          lineHeight: 1.6,
                          flexShrink: 0,
                        }}
                      >
                        0{i + 1}
                      </span>
                      <span style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.84rem", lineHeight: 1.65 }}>
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Relevant Courses */}
              <div
                style={{
                  marginTop: "1.5rem",
                  paddingTop: "1.25rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <div
                  className="font-condensed"
                  style={{
                    color: "rgba(245, 245, 247, 0.55)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: 10,
                  }}
                >
                  Relevant Coursework
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {education.relevantCourses.map((course) => (
                    <span
                      key={course}
                      className="tag-pill"
                      style={{
                        borderColor: "rgba(165, 161, 245, 0.26)",
                        color: "rgba(245, 245, 247, 0.85)",
                      }}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Campus Research Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            maxWidth: "58rem",
            margin: "0 auto 2rem",
          }}
        >
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, rgba(165,161,245,0.28))" }} />
          <span
            className="font-condensed"
            style={{
              color: "#A5A1F5",
              fontSize: "0.84rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Campus Research Projects
          </span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, rgba(165,161,245,0.28))" }} />
        </motion.div>

        {/* Research Cards Grid */}
        <div className="three-col-cards" style={{ maxWidth: "58rem", margin: "0 auto" }}>
          {researchProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              id={project.id}
              initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard
                glowColor={`${project.accentColor}38`}
                style={{
                  background: "#14131A",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "1.25rem",
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Index + Title */}
                <div
                  style={{
                    padding: "1.25rem 1.25rem 0.85rem",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.8rem",
                  }}
                >
                  <div
                    className="font-condensed"
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "0.7rem",
                      background: project.accentBg,
                      border: `1px solid ${project.accentBorder}`,
                      color: project.accentColor,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.9rem",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {project.index}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4
                      className="font-display"
                      style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem", lineHeight: 1.3 }}
                    >
                      {project.title}
                    </h4>
                    <div style={{ color: "rgba(245, 245, 247, 0.52)", fontSize: "0.72rem", marginTop: 4 }}>
                      {project.subtitle}
                    </div>
                  </div>
                </div>

                {/* Highlight */}
                <div style={{ padding: "0 1.25rem", flex: 1 }}>
                  <p style={{ color: "rgba(245, 245, 247, 0.7)", fontSize: "0.8rem", lineHeight: 1.68 }}>
                    {project.highlights[0]?.text}
                  </p>
                  {project.highlights[0]?.badge && (
                    <span
                      className="font-condensed"
                      style={{
                        display: "inline-block",
                        marginTop: 10,
                        background: project.accentBg,
                        border: `1px solid ${project.accentBorder}`,
                        color: project.accentColor,
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        padding: "2px 10px",
                        borderRadius: 9999,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {project.highlights[0].badge}
                    </span>
                  )}
                </div>

                {/* Tags */}
                <div
                  style={{
                    padding: "0.85rem 1.25rem 1.15rem",
                    borderTop: "1px solid rgba(255, 255, 255, 0.07)",
                    marginTop: "0.95rem",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.35rem",
                  }}
                >
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
