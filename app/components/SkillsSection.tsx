"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import { useCanHover } from "../hooks/useCanHover";

const skillCategories = [
  {
    id: "web-software",
    index: "01",
    title: "Web, Cloud & AI Engineering",
    accent: "#F5F5F7",
    accentBg: "rgba(255, 255, 255, 0.06)",
    accentBorder: "rgba(255, 255, 255, 0.14)",
    skills: [
      "HTML5 / CSS3 / JS / TypeScript / PHP",
      "Laravel, Next.js, ReactJS, Tailwind CSS",
      "Python & Deep Learning (LSTM Autoencoders)",
      "Computer Vision",
      "MySQL, PostgreSQL, Cloudflare R2",
      "Vercel, Cloudflare Workers, Docker",
      "Git / GitLab, Socket.IO & WebSockets",
    ],
  },
  {
    id: "industrial-automation",
    index: "02",
    title: "Industrial Automation & Hardware",
    accent: "#F5F5F7",
    accentBg: "rgba(255, 255, 255, 0.06)",
    accentBorder: "rgba(255, 255, 255, 0.14)",
    skills: [
      "PLC Programming (Mitsubishi)",
      "SCADA & DCS Systems",
      "Automation & IoT (C, C++, C#)",
      ".NET Framework & Node-RED",
      "Embedded Systems & Sensors",
      "3D CAD (Autodesk Fusion)",
    ],
  },
  {
    id: "it-governance-tools",
    index: "03",
    title: "IT Governance & Project Tools",
    accent: "#F5F5F7",
    accentBg: "rgba(255, 255, 255, 0.06)",
    accentBorder: "rgba(255, 255, 255, 0.14)",
    skills: [
      "IT Project Management & SDLC Governance",
      "Critical Path Scheduling & Risk Mitigation",
      "Test Capacity Planning & Stakeholder Mgmt",
      "Jira, PVCS, Remedy",
      "Microsoft Excel (Advanced Tracker Modelling)",
      "Microsoft Teams, SharePoint, Google Workspace",
      "Adobe Creative Software",
    ],
  },
];

export default function SkillsSection() {
  const canHover = useCanHover();
  return (
    <section
      id="skills"
      className="bg-skills section-pad"
      style={{ position: "relative" }}
    >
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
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
            Tech Stack &amp; Capabilities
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
            Skills &amp; <span style={{ color: "rgba(245, 245, 247, 0.55)" }}>Technologies</span>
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
            Core engineering capabilities across full-stack web &amp; cloud, industrial automation &amp; IIoT, and enterprise IT governance.
          </p>
        </motion.div>

        {/* 3-Column Editorial Aura Skill Cards */}
        <div className="three-col-cards">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.id}
              id={cat.id}
              initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: catIdx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard
                maxTilt={4}
                glowColor="rgba(255, 255, 255, 0.12)"
                style={{
                  background: "#141418",
                  border: `1px solid ${cat.accentBorder}`,
                  borderRadius: "1.35rem",
                  padding: "1.65rem",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 20px 44px -18px rgba(0, 0, 0, 0.72)",
                }}
              >
                {/* Category Header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1.1rem",
                  }}
                >
                  <span
                    className="font-condensed"
                    style={{
                      background: cat.accentBg,
                      border: `1px solid ${cat.accentBorder}`,
                      color: cat.accent,
                      fontSize: "0.85rem",
                      fontWeight: 800,
                      padding: "3px 11px",
                      borderRadius: "0.6rem",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {cat.index}
                  </span>
                  <span
                    className="font-condensed"
                    style={{
                      color: "rgba(245, 245, 247, 0.48)",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {cat.skills.length} Skills
                  </span>
                </div>

                <h3
                  className="font-display"
                  style={{
                    color: "#F5F5F7",
                    fontWeight: 700,
                    fontSize: "1.12rem",
                    lineHeight: 1.25,
                    marginBottom: "1.25rem",
                  }}
                >
                  {cat.title}
                </h3>

                {/* Editorial Divider List */}
                <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                  {cat.skills.map((skill, sIdx) => (
                    <motion.div
                      key={skill}
                      whileHover={canHover ? { x: 4 } : undefined}
                      transition={{ type: "spring", stiffness: 420, damping: 28 }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0.6rem 0",
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                        <span
                          className="font-condensed"
                          style={{
                            color: "rgba(245, 245, 247, 0.5)",
                            fontSize: "0.78rem",
                            fontWeight: 700,
                            width: "1.1rem",
                            opacity: 0.85,
                          }}
                        >
                          {sIdx + 1}
                        </span>
                        <span
                          style={{
                            color: "rgba(245, 245, 247, 0.86)",
                            fontSize: "0.84rem",
                            fontWeight: 500,
                          }}
                        >
                          {skill}
                        </span>
                      </div>
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "rgba(245, 245, 247, 0.5)",
                          opacity: 0.45,
                          flexShrink: 0,
                        }}
                      />
                    </motion.div>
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
