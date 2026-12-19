"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCanHover } from "../hooks/useCanHover";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
  const canHover = useCanHover();
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(8, 8, 12, 0.88)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "5.25rem 1.25rem 1.5rem 1.25rem",
            overflowY: "auto",
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Curriculum Vitae preview"
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="aura-card-glow"
            style={{
              width: "100%",
              maxWidth: "54rem",
              maxHeight: "calc(100vh - 7rem)",
              background: "#131317",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderRadius: "1.4rem",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Modal Top Header Bar */}
            <div
              style={{
                padding: "0.95rem 1.5rem",
                background: "rgba(255, 255, 255, 0.03)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.09)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
                gap: "1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
                <span
                  className="font-display"
                  style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "-0.01em" }}
                >
                  Curriculum Vitae: ATS Preview
                </span>
                <span
                  className="font-condensed"
                  style={{
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "rgba(245, 245, 247, 0.8)",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    padding: "2px 10px",
                    borderRadius: "9999px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  View Only
                </span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close CV Modal"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.22)",
                  color: "#F5F5F7",
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  transition: "all 0.2s",
                  flexShrink: 0,
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.12)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.45)";
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.22)";
                }}
              >
                ✕
              </button>
            </div>

            {/* Scrollable Document Container */}
            <div
              className="cv-modal-scroll"
              style={{
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
                background: "linear-gradient(to bottom, #131317, #101014)",
              }}
            >
              {/* Document Paper Container */}
              <div
                className="cv-modal-paper"
                style={{
                  background: "rgba(255, 255, 255, 0.025)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "1.1rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.5rem",
                  boxShadow: "inset 0 0 30px rgba(0,0,0,0.35)",
                }}
              >
                {/* ── HEADER SECTION ── */}
                <div style={{ textAlign: "center", borderBottom: "1px solid rgba(255, 255, 255, 0.16)", paddingBottom: "1.25rem" }}>
                  <h1
                    className="font-display"
                    style={{ fontSize: "clamp(1.25rem, 4.2vw, 1.95rem)", fontWeight: 800, color: "#F5F5F7", letterSpacing: "0.02em", marginBottom: "0.6rem" }}
                  >
                    KEVIN SAFRISAL MAULANA
                  </h1>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "0.75rem",
                      color: "rgba(245, 245, 247, 0.8)",
                      fontSize: "0.82rem",
                      fontWeight: 500,
                    }}
                  >
                    <span>+62 821 3260 9848</span>
                    <span style={{ color: "rgba(255,255,255,0.25)" }}>|</span>
                    <a href="mailto:kevinsafrisal@gmail.com" style={{ color: "#F5F5F7", textDecoration: "none" }}>
                      kevinsafrisal@gmail.com
                    </a>
                    <span style={{ color: "rgba(255,255,255,0.25)" }}>|</span>
                    <a href="https://www.linkedin.com/in/kevinsafrisal/" target="_blank" rel="noreferrer" style={{ color: "#F5F5F7", textDecoration: "none" }}>
                      linkedin.com/in/kevinsafrisal/
                    </a>
                    <span style={{ color: "rgba(255,255,255,0.25)" }}>|</span>
                    <a href="https://github.com/kkevinsm" target="_blank" rel="noreferrer" style={{ color: "#F5F5F7", textDecoration: "none" }}>
                      github.com/kkevinsm
                    </a>
                    <span style={{ color: "rgba(255,255,255,0.25)" }}>|</span>
                    <a href="https://kevinsafrisal.web.id" target="_blank" rel="noreferrer" style={{ color: "#F5F5F7", textDecoration: "none" }}>
                      kevinsafrisal.web.id
                    </a>
                  </div>
                  <div style={{ color: "rgba(245, 245, 247, 0.55)", fontSize: "0.8rem", marginTop: "0.4rem" }}>
                    Jakarta, Indonesia
                  </div>
                </div>

                {/* ── SUMMARY ── */}
                <div>
                  <p style={{ color: "rgba(245, 245, 247, 0.85)", fontSize: "0.85rem", lineHeight: 1.7, textAlign: "justify" }}>
                    A highly motivated 2026 Automation Electrical Engineering graduate from Institut Teknologi Sepuluh Nopember (ITS) with a <strong style={{ color: "#FFFFFF" }}>GPA of 3.51</strong>, passionate about industrial automation, IoT Integration, and Technology Innovation. Complemented by strong capabilities in Full-Stack Web Development, and SDLC Workflows. Successfully developing various projects involving smart system, PLCs, SCADA, microcontrollers, and web applications. Experienced as a committee member and active participant in organizational activities. Adept at complex problem-solving, critical thinking, and collaborating in multidisciplinary teams to drive impactful technological innovations.
                  </p>
                </div>

                {/* ── WORK EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "1rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      WORK EXPERIENCE
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    {/* PT Bank Negara Indonesia */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>
                          PT Bank Negara Indonesia <span style={{ fontWeight: 400, color: "rgba(245,245,247,0.58)" }}>(Central Jakarta)</span>
                        </span>
                        <span style={{ color: "rgba(245, 245, 247, 0.58)", fontSize: "0.8rem", fontWeight: 600 }}>Sep 2026 – Present</span>
                      </div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        IT Project Manager Intern - Maganghub by KEMNAKER RI
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <li>Governed a 241-working-day master schedule and testing plan for 8,904 test cases (10 testers) across BNIdirect Supply Chain apps (FSCM) Release 3 using Jira and Excel critical path models.</li>
                        <li>Coordinated end-to-end SDLC across 4 parallel development streams and 10+ divisions for BNIdirect Supply Chain, verifying GitLab code sign-offs, Delivery Forms (DF), and microservices readiness to accelerate time-to-market by 6 to 11 weeks.</li>
                        <li>Collaborated with developers and QA team to triage production incidents, coordinate query optimization in Pre-Production environments (reducing response latency to &lt;30s), and manage controlled rollback/re-promotion workflows.</li>
                        <li>Aligned technical specifications and validation workflows for REST/SOA API integrations and large-scale database migrations (239,000+ records), resolving 14–15 data discrepancies ahead of year-end change freezes.</li>
                      </ul>
                    </div>

                    {/* Freelance Full-Stack Web Developer */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>
                          Freelance Full-Stack Web Developer <span style={{ fontWeight: 400, color: "rgba(245,245,247,0.58)" }}>(Remote)</span>
                        </span>
                        <span style={{ color: "rgba(245, 245, 247, 0.58)", fontSize: "0.8rem", fontWeight: 600 }}>Aug 2025 – Present</span>
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: "0.4rem 0 0 0", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <li>Delivered end-to-end for clients: PRD, Figma prototype, frontend, backend/API, database, deployment.</li>
                        <li>Built a lot of Company profile website, order-tracking app, Industrial level dashboard, Custom e-commerce site for local perfume brand, E-Raport system for Highschool, Catering order management system, etc.</li>
                        <li>Built and operate GenMagang (<a href="https://genmagang.web.id" target="_blank" rel="noreferrer" style={{ color: "#F5F5F7", textDecoration: "underline" }}>genmagang.web.id</a>), an AI generator platform for MagangHub participants with real users.</li>
                      </ul>
                    </div>

                    {/* PT Sharp */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>
                          PT SHARP Electronics Indonesia <span style={{ fontWeight: 400, color: "rgba(245,245,247,0.58)" }}>(Karawang, West Java)</span>
                        </span>
                        <span style={{ color: "rgba(245, 245, 247, 0.58)", fontSize: "0.8rem", fontWeight: 600 }}>Nov 2025 – Feb 2026</span>
                      </div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        Production Engineering Intern
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <li>Developed a Quality Prediction System Based on Torque Profiles Analysis at Auto Bellow Machine using Deep Learning (LSTM Autoencoders) Method. <em>(Final Project)</em></li>
                        <li>Engineered a Centralized Production Monitoring System dashboard using Node-RED, .NET Framework and SQL databases, enabling real-time visualization of manufacturing operations and critical factory floor data.</li>
                        <li>Integrated 22 PLCs and HMIs across multiple workstations utilizing TCP-based communication protocols to fulfill the networking and data transmission requirements of the centralized monitoring project.</li>
                        <li>Established robust Industrial IoT data pipelines to interface Mitsubishi PLCs with the web platform, ensuring reliable data streaming and connectivity of key process parameters.</li>
                      </ul>
                    </div>

                    {/* PT Petrokimia Gresik */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>
                          PT Petrokimia Gresik <span style={{ fontWeight: 400, color: "rgba(245,245,247,0.58)" }}>(Gresik, East Java)</span>
                        </span>
                        <span style={{ color: "rgba(245, 245, 247, 0.58)", fontSize: "0.8rem", fontWeight: 600 }}>May 2025 – Aug 2025</span>
                      </div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        Instrumentation Maintenance Engineering Intern
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <li>Analyzed control system performance by monitoring DCS and HMI data to identify operational anomalies and support system optimization efforts.</li>
                        <li>Supported field technicians in the calibration, troubleshooting, and preventive maintenance of critical process instruments (e.g., transmitters, control valves) to ensure plant operational reliability.</li>
                        <li>Successfully designed control system architecture and Process Flow Diagram (PFD) for a strategic steam turbine retrofit project, migrating the system from conventional control to a modern DCS.</li>
                        <li>Contributed directly to the engineering phase by defining technical specifications and integration workflows for critical new components, successfully reducing downtime of critical instruments by an estimated 15%.</li>
                      </ul>
                    </div>

                    {/* PT Pertamina Trans Kontinental */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>
                          PT Pertamina Trans Kontinental <span style={{ fontWeight: 400, color: "rgba(245,245,247,0.58)" }}>(Semarang, Central Java)</span>
                        </span>
                        <span style={{ color: "rgba(245, 245, 247, 0.58)", fontSize: "0.8rem", fontWeight: 600 }}>Aug 2023 – Nov 2023</span>
                      </div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        Research Engineering Intern - ARSY B Mark II (Remote-Controlled Buoy)
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <li>Product redesign and manufacturing of a feature-upgraded remote controller using 3D printing technology, improving ergonomic usability and successfully reducing the device&apos;s overall weight by 40%.</li>
                        <li>Executed comprehensive maintenance and system troubleshooting on the ARSY B MARK II&apos;s hull and propulsion mechanisms to ensure maximum operational readiness and reliability.</li>
                        <li>Integrated an advanced vision camera system into the remote-controlled buoy, enhancing real-time monitoring capabilities and enabling more precise navigation control.</li>
                        <li>Engineered and implemented an automated &quot;return-to-home&quot; feature, significantly improving the device&apos;s operational efficiency and ensuring secure recovery protocols.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── EDUCATION LEVEL ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.75rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      EDUCATION LEVEL
                    </h2>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap" }}>
                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>Institut Teknologi Sepuluh Nopember</div>
                      <div style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", marginTop: 2 }}>
                        Diploma 4 of Automation Electrical Engineering, <em style={{ color: "#FFFFFF" }}>GPA 3.51/4.00</em>
                      </div>
                    </div>
                    <span style={{ color: "rgba(245, 245, 247, 0.58)", fontSize: "0.8rem", fontWeight: 600 }}>July 2022 – Sep 2026</span>
                  </div>
                </div>

                {/* ── RESEARCH PROJECT ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "1rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      RESEARCH PROJECT
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        Building Structural Health Monitoring System
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <li>Developed a monitoring framework that allows the collection and analysis of structural data in real-time, successfully identifying 95% of structural anomalies during initial testing.</li>
                        <li>Implemented an early warning system to notify relevant stakeholders of potential structural issues.</li>
                        <li>Developed a responsive website utilizing Laravel, ReactJS, Socket.IO, and MySQL for robust data storage, to enable real-time monitoring with a latency as low as 200 milliseconds.</li>
                        <li>Designed custom enclosures for all sensors utilized in the project, implemented using 3D printing technology to ensure precision, functionality, and durability.</li>
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        Thermal Imaging for Automation HVAC (Heating, Ventilation, and Air Conditioning) &amp; Web Control Platform
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <li>Designed an advanced thermal imaging system for precise temperature measurement across different zones within a room.</li>
                        <li>Developed an intelligent air conditioning control system utilizing real-time temperature data, optimizing AC energy consumption by up to 20% based on real-time data.</li>
                        <li>Designed and developed a web application with an optimized SQL database architecture enabling seamless API data transmission, providing users with intuitive tools to monitor temperatures and adjust settings effortlessly.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── ORGANISATION EXPERIENCES ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      ORGANISATION EXPERIENCES
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>Badan Eksekutif Mahasiswa Institut Teknologi Sepuluh Nopember (BEM ITS)</span>
                        <span style={{ color: "rgba(245, 245, 247, 0.58)", fontSize: "0.78rem", fontWeight: 600 }}>Nov 2023 – Nov 2024</span>
                      </div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Strategic Communication Ministry</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Produced 15 pieces of engaging content per month for BEM ITS campaigns across platforms such as Instagram and YouTube, significantly increasing audience engagement by 50%.
                      </p>
                    </div>

                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>Himpunan Mahasiswa Departemen Teknik Elektro Otomasi (HMDTEO)</span>
                        <span style={{ color: "rgba(245, 245, 247, 0.58)", fontSize: "0.78rem", fontWeight: 600 }}>Oct 2023 – Oct 2024</span>
                      </div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Public Relation (Media department)</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Responsible for content publication and handling media-related needs for HMDTEO, ensuring effective communication and maintaining a positive public image.
                      </p>
                    </div>
                  </div>
                </div>

                {/* ── COMMITTEE/VOLUNTEER EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      COMMITTEE/VOLUNTEER EXPERIENCE
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>Future Energy Summit 2024 (FUTUREST) by SRE ITS</div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Manager of Media Production Division</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Led a team of 8 people in the planning, coordination, and execution of visual content and media production for an event successfully attended by 1500+ participants.
                      </p>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>INI LHO ITS! 2024</div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Media Production Division</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Executed all aspects of content marketing for the event, including handling camera operations and editing to produce high-quality, engaging promotional materials.
                      </p>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>GERIGI ITS 2024</div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Media Production Division</div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, paddingLeft: "1.2rem", lineHeight: 1.5 }}>
                        <li>Editor for the event after-movie on YouTube, garnering over 26,000 views through engaging storytelling.</li>
                        <li>Served as editor, content director, and camera operator overseeing visual creative direction.</li>
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>UKM EXPO ITS 2024</div>
                      <div style={{ color: "rgba(245, 245, 247, 0.72)", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Creative Documentation Division</div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, paddingLeft: "1.2rem", lineHeight: 1.5 }}>
                        <li>Director for a short movie series campaign (script development, directing on-set production, managing cast &amp; crew).</li>
                        <li>Camera operator and video editor, managing drone operations during events.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── SKILLS, ACHIEVEMENTS & OTHER EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      SKILLS, ACHIEVEMENTS &amp; OTHER EXPERIENCE
                    </h2>
                  </div>

                  <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.84rem", marginBottom: "0.45rem" }}>
                    Hard Skills/Technical:
                  </div>
                  <ul style={{ color: "rgba(245, 245, 247, 0.8)", fontSize: "0.82rem", lineHeight: 1.7, paddingLeft: "1.25rem", margin: "0 0 0.75rem 0", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <li><strong style={{ color: "#F5F5F7" }}>Programming Languages:</strong> Web Development Frontend/Backend (HTML5, CSS3, JavaScript, TypeScript, PHP, SQL), PLC Programming, Automation/IoT Programming (C, C++, C#), and Python.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Databases:</strong> MySQL, PostgreSQL/Supabase, Qdrant (vector DB)</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Frameworks &amp; Libraries:</strong> Laravel, Next.JS, React.JS, Node.JS, Tailwind CSS, .NET Framework, Socket.IO.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Cloud, Deployment &amp; DevOps:</strong> Docker, Git/Gitlab, WebSockets, Vercel, Cloudflare Workers.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Machine Learning:</strong> Deep Learning (LSTM Autoencoders), Computer Vision.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>AI Tools:</strong> Claude Code, Google AI Studio/Gemini, Github Copilot.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>LLM &amp; RAG:</strong> Claude API, hybrid search (vector + BM25), Inngest, OCR (Tesseract).</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Project &amp; IT Governance:</strong> IT Project Management, SDLC Governance, Critical Path Scheduling, Test Capacity Planning, Risk Mitigation, Cross-Functional Stakeholder Management.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Project Tools:</strong> Jira, Microsoft Excel (Advanced Tracker Modelling), Microsoft Teams, SharePoint, PVCS, Remedy.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Industrial / IoT:</strong> Mitsubishi PLC (MC Protocol), HMI/SCADA, Node-RED.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Tools:</strong> Autodesk Fusion, Adobe Creative Software, Microsoft Office, Google Workspace.</li>
                  </ul>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", color: "rgba(245, 245, 247, 0.8)", fontSize: "0.82rem", lineHeight: 1.65 }}>
                    <div><strong style={{ color: "#F5F5F7" }}>Soft Skills:</strong> Collaborative, Leadership, Project Management, Problem solver, Critical thinking, Adaptive.</div>
                    <div><strong style={{ color: "#F5F5F7" }}>Languages:</strong> Indonesia (Native proficiency), English (Professional Working Proficiency).</div>
                    <div><strong style={{ color: "#F5F5F7" }}>Project-based learning (College):</strong> Mobile Robot Vacuum Cleaner, Line Tracer Analog Robot.</div>
                    <div><strong style={{ color: "#F5F5F7" }}>Achievement:</strong> 1st Winner: Final Project at High School with <em>&quot;Prototype Automatic Door Lock system using Mask and Thermal Detection Based on IoT for COVID19 Prevention&quot;</em>.</div>
                    <div><strong style={{ color: "#F5F5F7" }}>Certifications:</strong> Intro to Data Analytics by RevoU Online Course</div>
                    <div><strong style={{ color: "#F5F5F7" }}>Participant:</strong> LIGA PKM VGK ITS 2024 with <em>&quot;AquaVision: Optimising Fish Catching with a Real-Time Integrated Subsea Docking System for Mapping and Detecting Fish Types in the Sea&quot;</em>.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Bottom Bar */}
            <div
              style={{
                padding: "0.9rem 1.75rem",
                background: "rgba(10, 10, 14, 0.65)",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <span style={{ color: "rgba(245, 245, 247, 0.65)", fontSize: "0.78rem" }}>
                Official ATS Resume Preview · View Only
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <motion.button
                  type="button"
                  onClick={() => {
                    try {
                      window.print();
                    } catch { }
                  }}
                  whileHover={
                    canHover
                      ? {
                          scale: 1.04,
                          boxShadow: "0 0 22px rgba(203, 239, 108, 0.42)",
                        }
                      : undefined
                  }
                  whileTap={{ scale: 0.96 }}
                  style={{
                    background: "#CBEF6C",
                    color: "#0F0F12",
                    border: "1px solid rgba(203, 239, 108, 0.7)",
                    borderRadius: "9999px",
                    padding: "10px 20px",
                    minHeight: 44,
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>Print / Save PDF</span>
                </motion.button>

                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    color: "#F5F5F7",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                    borderRadius: "9999px",
                    padding: "10px 20px",
                    minHeight: 44,
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") e.currentTarget.style.background = "rgba(255, 255, 255, 0.14)";
                  }}
                  onPointerLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
