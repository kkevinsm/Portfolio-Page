"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

const skillCategories = [
  {
    id: "industrial-automation",
    title: "Industrial Automation & Hardware",
    icon: "⚙️",
    skills: [
      "PLC Programming",
      "SCADA Systems",
      "Automation & IoT (C/C++/C#)",
      "Embedded Systems",
      "3D Design (Autodesk Fusion)",
      "Mitsubishi FX-Series",
      "Node-RED",
      "Sensors & Microcontrollers",
    ],
  },
  {
    id: "web-software",
    title: "Web & Software Engineering",
    icon: "💻",
    skills: [
      "Frontend & Backend",
      "HTML / CSS / JS",
      "PHP & Laravel",
      "ReactJS & Next.js",
      "Python Programming",
      "MySQL",
      "TypeScript",
      "Socket.IO",
    ],
  },
  {
    id: "creative-tools",
    title: "Creative Tools",
    icon: "🎨",
    skills: [
      "Adobe Creative Software",
      "Capcut",
      "Canva Design",
      "Videography & Video Editing",
      "Microsoft Office",
      "Google Workspace",
    ],
  },
];

const glassCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "1.1rem",
  padding: "1.75rem",
  height: "100%",
  display: "flex",
  flexDirection: "column",
};

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-skills" style={{ paddingTop: "6rem", paddingBottom: "6rem", position: "relative" }}>
      <div
        style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 1,
          background: "linear-gradient(to right, transparent, rgba(73,135,164,0.4), transparent)",
        }}
      />

      <div className="section-container">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(16px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
            <span style={{ color: "#4987A4", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Tech Stack & Capabilities
            </span>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
          </div>
          <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "white", lineHeight: 1.3 }}>
            Skills &{" "}
            <span style={{ backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Technologies
            </span>
          </h2>
        </motion.div>

        {/* ── 3-col horizontal cards grid ── */}
        <div className="three-col-cards">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.id}
              id={cat.id}
              initial={{ opacity: 0, y: 30, filter: "blur(14px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: catIdx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard glowColor="rgba(73,135,164,0.35)" style={glassCard}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.25rem" }}>
                  <span style={{ fontSize: "1.3rem" }}>{cat.icon}</span>
                  <h3 style={{ color: "white", fontWeight: 700, fontSize: "0.95rem" }}>{cat.title}</h3>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.08 }}
                      className="tag-pill"
                      style={{ cursor: "default" }}
                    >
                      {skill}
                    </motion.span>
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
