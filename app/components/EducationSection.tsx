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
  status: "Ongoing",
  logo: null,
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
    title: "Development ARSY B MK II",
    subtitle: "For PT PERTAMINA Trans Kontinental — Remote Controlled Buoy",
    icon: "🚢",
    accentColor: "#4987A4",
    accentBg: "rgba(73,135,164,0.12)",
    accentBorder: "rgba(73,135,164,0.28)",
    tags: ["3D Printing", "Computer Vision", "Embedded Systems", "RC Systems"],
    highlights: [
      {
        text: "Re-designed and built a more ergonomic and feature-upgraded Remote Controller using 3D printing, successfully reducing remote controller weight by 30%.",
        badge: "−30% Weight",
      },
      { text: "Maintenance of the ARSY B MARK II's hull and propulsion mechanism." },
      { text: "Integrated a vision camera feature to facilitate more precise control." },
      { text: "Added an automatic return-to-home feature for efficient navigation." },
    ],
  },
  {
    id: "research-shms",
    title: "Building Structural Health Monitoring System",
    subtitle: "Real-time structural anomaly detection & early warning platform",
    icon: "🏗️",
    accentColor: "#8b5cf6",
    accentBg: "rgba(139,92,246,0.12)",
    accentBorder: "rgba(139,92,246,0.28)",
    tags: ["Laravel", "ReactJS", "Socket.IO", "3D Printing", "IoT Sensors", "Real-time"],
    highlights: [
      {
        text: "Developed a monitoring framework for collection and real-time analysis of structural data, successfully detecting 95% of structural anomalies during initial testing.",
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
    title: "CCTV Thermal for Automation HVAC",
    subtitle: "Heating, Ventilation, and Air Conditioning — intelligent thermal control",
    icon: "🌡️",
    accentColor: "#f59e0b",
    accentBg: "rgba(245,158,11,0.1)",
    accentBorder: "rgba(245,158,11,0.25)",
    tags: ["Thermal Imaging", "Computer Vision", "Web App", "HVAC", "IoT", "Energy Optimization"],
    highlights: [
      { text: "Designed an advanced thermal imaging system for precise temperature measurement across different zones within a room." },
      {
        text: "Developed an intelligent air conditioning control system utilizing real-time temperature data, optimizing AC energy consumption by up to 20%.",
        badge: "−20% Energy",
      },
      { text: "Designed and developed a web application enabling seamless data transmission with intuitive tools to monitor temperatures and adjust settings effortlessly." },
    ],
  },
];

export default function EducationSection() {
  const gpaPercent = (3.51 / 4.0) * 100;

  return (
    <section id="education" className="bg-education" style={{ paddingTop: "6rem", paddingBottom: "6rem", position: "relative" }}>
      {/* Top divider */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(73,135,164,0.4), transparent)" }} />

      <div className="section-container">

        {/* ═══════════════════════════════════════
            SECTION HEADER
        ═══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(16px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
            <span style={{ color: "#4987A4", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Academic
            </span>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
          </div>
          <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "white", lineHeight: 1.3 }}>
            Education &{" "}
            <span style={{ backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Research
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.875rem", marginTop: "0.75rem" }}>
            Academic background and campus research projects.
          </p>
        </motion.div>

        {/* ═══════════════════════════════════════
            EDUCATION CARD
        ═══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(18px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: "56rem", margin: "0 auto 3.5rem" }}
        >
          <motion.div
            whileHover={{ boxShadow: "0 0 40px rgba(73,135,164,0.2)" }}
            style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: "1.25rem", overflow: "hidden", transition: "box-shadow 0.3s ease" }}
          >
            {/* Card Header */}
            <div style={{ background: "rgba(73,135,164,0.12)", borderBottom: "1px solid rgba(73,135,164,0.2)", padding: "1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                {/*
                  TO CUSTOMIZE: Replace placeholder below with your actual ITS logo:
                  <Image src="/images/logos/its_logo.png" alt="ITS" width={52} height={52}
                    style={{ borderRadius: 10, objectFit: "contain", background:"white", padding:4 }} />
                */}
                <div title="Replace with ITS logo" style={{ width: 52, height: 52, borderRadius: "0.75rem", background: "linear-gradient(135deg, rgba(73,135,164,0.25), rgba(211,235,249,0.08))", border: "1px solid rgba(73,135,164,0.4)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.6rem", fontWeight: 800, color: "#D3EBF9", letterSpacing: "0.04em", position: "relative", overflow: "hidden" }}>
                  {education.shortName}
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: "rgba(73,135,164,0.6)" }} />
                </div>
                <div>
                  <div style={{ color: "white", fontWeight: 700, fontSize: "1rem", lineHeight: 1.3 }}>{education.institution}</div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.72rem", marginTop: 3 }}>📍 {education.location}</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                <div style={{ background: "rgba(0,0,0,0.25)", border: "1px solid rgba(73,135,164,0.35)", color: "#4987A4", fontSize: "0.72rem", fontWeight: 600, padding: "4px 14px", borderRadius: 9999, whiteSpace: "nowrap" }}>
                  {education.period}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />
                  <span style={{ color: "#4ade80", fontSize: "0.7rem", fontWeight: 600 }}>{education.status}</span>
                </div>
              </div>
            </div>

            {/* Card Body */}
            <div style={{ padding: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: "1.5rem", paddingBottom: "1.25rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <span style={{ fontSize: "1.2rem" }}>🎓</span>
                <span style={{ color: "white", fontWeight: 600, fontSize: "0.95rem" }}>{education.degree}</span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "2rem", alignItems: "start" }}>
                {/* GPA Block */}
                <div style={{ background: "rgba(73,135,164,0.1)", border: "1px solid rgba(73,135,164,0.25)", borderRadius: "1rem", padding: "1.25rem 1.5rem", textAlign: "center", minWidth: 130 }}>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.65rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>GPA</div>
                  <div style={{ fontSize: "2.5rem", fontWeight: 800, backgroundImage: "linear-gradient(to bottom, #D3EBF9, #4987A4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 1 }}>
                    {education.gpa}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.72rem", marginTop: 4 }}>out of {education.gpaMax}</div>
                  <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 9999, overflow: "hidden", marginTop: 12 }}>
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${gpaPercent}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }} style={{ height: "100%", borderRadius: 9999, background: "linear-gradient(to right, #4987A4, #D3EBF9)" }} />
                  </div>
                  <div style={{ color: "rgba(211,235,249,0.5)", fontSize: "0.6rem", marginTop: 6 }}>{gpaPercent.toFixed(0)}% of max</div>
                </div>

                {/* Highlights */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.68rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Key Focus Areas</div>
                  {education.highlights.map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.08 }} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#4987A4", display: "inline-block", flexShrink: 0, marginTop: 7 }} />
                      <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.82rem", lineHeight: 1.7 }}>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Relevant Courses */}
              <div style={{ marginTop: "1.25rem", paddingTop: "1.25rem", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.68rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Relevant Coursework</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {education.relevantCourses.map((course) => (
                    <span key={course} className="tag-pill">{course}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ═══════════════════════════════════════
            RESEARCH PROJECTS
        ═══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
          style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: "1.75rem", maxWidth: "56rem", margin: "0 auto 2rem" }}
        >
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.1))" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: "1rem" }}>🔬</span>
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Campus Research Projects
            </span>
          </div>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, rgba(255,255,255,0.1))" }} />
        </motion.div>

        <div className="three-col-cards" style={{ maxWidth: "56rem", margin: "0 auto" }}>
          {researchProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              id={project.id}
              initial={{ opacity: 0, y: 30, filter: "blur(14px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard
                glowColor={`${project.accentColor}40`}
                style={{
                  background: "rgba(255,255,255,0.035)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "1.1rem",
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Card header accent strip */}
                <div style={{ height: 3, background: `linear-gradient(to right, ${project.accentColor}60, transparent)` }} />

                {/* Icon + Title */}
                <div style={{ padding: "1.1rem 1.1rem 0.75rem", display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "0.55rem", background: project.accentBg, border: `1px solid ${project.accentBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", flexShrink: 0 }}>
                    {project.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: "white", fontWeight: 700, fontSize: "0.82rem", lineHeight: 1.35 }}>{project.title}</div>
                    <div style={{ color: "rgba(255,255,255,0.38)", fontSize: "0.68rem", marginTop: 3 }}>{project.subtitle}</div>
                  </div>
                </div>

                {/* Description — first highlight only */}
                <div style={{ padding: "0 1.1rem", flex: 1 }}>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.78rem", lineHeight: 1.7 }}>
                    {project.highlights[0]?.text}
                  </p>
                  {project.highlights[0]?.badge && (
                    <span style={{ display: "inline-block", marginTop: 6, background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.25)", color: "#4ade80", fontSize: "0.6rem", fontWeight: 700, padding: "1px 8px", borderRadius: 9999, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      ✦ {project.highlights[0].badge}
                    </span>
                  )}
                </div>

                {/* Tags */}
                <div style={{ padding: "0.75rem 1.1rem 1rem", borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: "0.75rem", display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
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
