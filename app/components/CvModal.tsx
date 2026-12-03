"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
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
                  style={{ color: "#CBEF6C", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "-0.01em" }}
                >
                  Curriculum Vitae: ATS Preview
                </span>
                <span
                  className="font-condensed"
                  style={{
                    background: "rgba(203, 239, 108, 0.1)",
                    border: "1px solid rgba(203, 239, 108, 0.38)",
                    color: "#CBEF6C",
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
                  background: "rgba(18, 18, 22, 0.7)",
                  border: "1px solid rgba(203, 239, 108, 0.45)",
                  color: "#CBEF6C",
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
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(203, 239, 108, 0.16)";
                  e.currentTarget.style.borderColor = "#CBEF6C";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(18, 18, 22, 0.7)";
                  e.currentTarget.style.borderColor = "rgba(203, 239, 108, 0.45)";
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
                <div style={{ textAlign: "center", borderBottom: "1px solid rgba(203, 239, 108, 0.28)", paddingBottom: "1.25rem" }}>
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
                    <a href="mailto:kevinsafrisal@gmail.com" style={{ color: "#CBEF6C", textDecoration: "none" }}>
                      kevinsafrisal@gmail.com
                    </a>
                    <span style={{ color: "rgba(255,255,255,0.25)" }}>|</span>
                    <a href="https://www.linkedin.com/in/kevinsafrisal/" target="_blank" rel="noreferrer" style={{ color: "#A5A1F5", textDecoration: "none" }}>
                      linkedin.com/in/kevinsafrisal
                    </a>
                    <span style={{ color: "rgba(255,255,255,0.25)" }}>|</span>
                    <a href="https://github.com/kkevinsm" target="_blank" rel="noreferrer" style={{ color: "#7CE8FF", textDecoration: "none" }}>
                      github.com/kkevinsm
                    </a>
                  </div>
                  <div style={{ color: "rgba(245, 245, 247, 0.55)", fontSize: "0.8rem", marginTop: "0.4rem" }}>
                    Jakarta, Indonesia
                  </div>
                </div>

                {/* ── SUMMARY ── */}
                <div>
                  <p style={{ color: "rgba(245, 245, 247, 0.85)", fontSize: "0.85rem", lineHeight: 1.7, textAlign: "justify" }}>
                    A highly motivated last-year Electrical Automation Engineering student with a <strong style={{ color: "#CBEF6C" }}>GPA of 3.51</strong>, passionate about industrial automation, IoT Integration, and Technology Innovation. Complemented by strong capabilities in full-stack web development. Successfully developing various projects involving smart system, PLCs, SCADA, microcontrollers, and web applications. Experienced as a committee member and active participant in organizational activities. Adept at complex problem-solving, critical thinking, and collaborating in multidisciplinary teams to drive impactful technological innovations.
                  </p>
                </div>

                {/* ── WORK EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "1rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      WORK EXPERIENCE
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    {/* PT Sharp */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>
                          PT SHARP Electronics Indonesia <span style={{ fontWeight: 400, color: "rgba(245,245,247,0.58)" }}>(Karawang, West Java)</span>
                        </span>
                        <span style={{ color: "#A5A1F5", fontSize: "0.8rem", fontWeight: 600 }}>Nov 2025 – Feb 2026</span>
                      </div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        Production Engineering (Internship &amp; Thesis)
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <li>Developed a Quality Prediction System Based on Torque Profiles Analysis at Auto Bellow Machine using Deep Learning (LSTM Autoencoders) Method. <em>(Thesis)</em></li>
                        <li>Engineered a Centralized Production Monitoring System dashboard using Node-RED and .NET Framework, enabling real-time visualization of manufacturing operations and critical factory floor data.</li>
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
                        <span style={{ color: "#A5A1F5", fontSize: "0.8rem", fontWeight: 600 }}>May 2025 – Aug 2025</span>
                      </div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        Instrumentation Maintenance Engineering (Internship)
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <li>Analyzed control system performance by monitoring DCS and HMI data to identify operational anomalies and support system optimization efforts.</li>
                        <li>Supported field technicians in the calibration, troubleshooting, and preventive maintenance of critical process instruments (e.g., transmitters, control valves) to ensure plant operational reliability.</li>
                        <li>Successfully designed control system architecture and Process Flow Diagram (PFD) for a strategic steam turbine retrofit project, migrating the system from conventional control to a modern DCS.</li>
                        <li>Contributed directly to the engineering phase by defining technical specifications and integration workflows for critical new components, successfully reducing downtime of critical instruments by an estimated 15%.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── EDUCATION LEVEL ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.75rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      EDUCATION LEVEL
                    </h2>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap" }}>
                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>Institut Teknologi Sepuluh Nopember</div>
                      <div style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", marginTop: 2 }}>
                        Diploma 4 of Automation Electrical Engineering, <em style={{ color: "#F7C46C" }}>GPA 3.51/4.00</em>
                      </div>
                    </div>
                    <span style={{ color: "#A5A1F5", fontSize: "0.8rem", fontWeight: 600 }}>July 2022 – Sep 2026</span>
                  </div>
                </div>

                {/* ── RESEARCH PROJECT ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "1rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      RESEARCH PROJECT
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        Development ARSY B MK II For PT PERTAMINA Trans Kontinental (Remote Controlled Buoy)
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <li>Re-designed and built a more ergonomic and feature-upgraded Remote Controller using 3D printing, successfully reducing remote controller weight by 30%.</li>
                        <li>Maintenance of the ARSY B MARK II&apos;s hull and propulsion mechanism.</li>
                        <li>Integrated a vision camera feature to facilitate more precise control.</li>
                        <li>Adding an automatic return to home feature for efficient control.</li>
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        Building Structural Health Monitoring System
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <li>Developed a monitoring framework that allows the collection and analysis of structural data in real-time, successfully detecting 95% of structural anomalies during initial testing.</li>
                        <li>Implemented an early warning system to notify relevant stakeholders of potential structural issues.</li>
                        <li>Developed a responsive website utilizing Laravel, ReactJS, and Socket.IO to enable real-time monitoring with a latency as low as 200 milliseconds.</li>
                        <li>Designed custom enclosures for all sensors utilized in the project, implemented using 3D printing technology to ensure precision, functionality, and durability.</li>
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        CCTV Thermal for Automation HVAC (Heating, Ventilation, and Air Conditioning)
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <li>Designed an advanced thermal imaging system for precise temperature measurement across different zones within a room.</li>
                        <li>Developed an automated air conditioning control system utilizing real-time temperature data, optimizing AC energy consumption by up to 20% based on real-time data.</li>
                        <li>Designed and developed a web application enabling real-time data transmission, providing users with intuitive tools to monitor temperatures and adjust settings.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── FREELANCE & CREATIVE EXPERIENCES ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      FREELANCE EXPERIENCES
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.82rem", color: "rgba(245, 245, 247, 0.78)", lineHeight: 1.6 }}>
                    <div>
                      <strong style={{ color: "#F5F5F7" }}>Freelance Web Developer:</strong> As a freelance full-stack web developer, I have extensive experience in creating websites for company profiles, developing an online voting platform for an organization, and building sensor monitoring websites. I am proficient in utilizing frameworks such as Laravel and ReactJS to create dynamic, functional, and responsive web applications.
                    </div>
                    <div>
                      <strong style={{ color: "#F5F5F7" }}>Freelance Video Editor and Photographer:</strong> Specialized in capturing and editing high-quality visuals for various projects, including events, promotional content, and creative campaigns using professional cameras, stabilizers, and drones.
                    </div>
                    <div>
                      <strong style={{ color: "#F5F5F7" }}>Freelance Graphic Designer:</strong> Created visually compelling designs for branding, marketing materials, and digital content utilizing industry-standard design tools.
                    </div>
                  </div>
                </div>

                {/* ── ORGANISATION EXPERIENCES ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      ORGANISATION EXPERIENCES
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>Badan Eksekutif Mahasiswa Institut Teknologi Sepuluh Nopember (BEM ITS)</span>
                        <span style={{ color: "#A5A1F5", fontSize: "0.78rem", fontWeight: 600 }}>Nov 2023 – Nov 2024</span>
                      </div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Strategic Communication Ministry</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Produced 15 pieces of engaging content per month for BEM ITS campaigns across platforms such as Instagram and YouTube, significantly increasing audience engagement by 50%.
                      </p>
                    </div>

                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>Himpunan Mahasiswa Departemen Teknik Elektro Otomasi (HMDTEO)</span>
                        <span style={{ color: "#A5A1F5", fontSize: "0.78rem", fontWeight: 600 }}>Oct 2023 – Oct 2024</span>
                      </div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Public Relation (Media department)</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Responsible for content publication and handling media-related needs for HMDTEO, ensuring effective communication and maintaining a positive public image.
                      </p>
                    </div>
                  </div>
                </div>

                {/* ── COMMITTEE EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      COMMITTEE EXPERIENCE
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>Future Energy Summit 2024 (FUTUREST) by SRE ITS</div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Manager of Media Production Division</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Led a team of 8 people in the planning, coordination, and execution of visual content and media production for an event successfully attended by 1500+ participants.
                      </p>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>INI LHO ITS! 2024</div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Media Production Division</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Executed all aspects of content marketing for the event, including handling camera operations and editing to produce high-quality, engaging promotional materials.
                      </p>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>GERIGI ITS 2024</div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Media Production Division</div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, paddingLeft: "1.2rem", lineHeight: 1.5 }}>
                        <li>Editor for the event after-movie on YouTube, garnering over 26,000 views through engaging storytelling.</li>
                        <li>Served as editor, content director, and camera operator overseeing visual creative direction.</li>
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>UKM EXPO ITS 2024</div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Creative Documentation Division</div>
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
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      SKILLS, ACHIEVEMENTS &amp; OTHER EXPERIENCE
                    </h2>
                  </div>

                  <ul style={{ color: "rgba(245, 245, 247, 0.8)", fontSize: "0.82rem", lineHeight: 1.7, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <li><strong style={{ color: "#F5F5F7" }}>Languages:</strong> Indonesia (Native proficiency), English (TOEFL score 477).</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Soft Skills:</strong> Collaborative, Leadership, Project Management, Problem solver, Critical thinking, Adaptable.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Hard Skills:</strong> Web Development Frontend/Backend (HTML, CSS, JS, PHP, Laravel, React), PLC Programming, SCADA, Automation/IoT Programming (C, C++, C#), Python Programming, Embedded System, 3D Design (Autodesk Fusion), Adobe Creative Software, Microsoft Office Software.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Project-based Learning (College):</strong> Mobile Robot Vacuum Cleaner, Line Tracer Analog Robot.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Achievement:</strong> 1st Winner, Final Project at High School with <em>&quot;Prototype Automatic Door Lock system using Mask and Thermal Detection Based on IoT for COVID19 Prevention&quot;</em>.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>Participant:</strong> LIGA PKM VGK ITS 2024 with <em>&quot;AquaVision: Optimising Fish Catching with a Real-Time Integrated Subsea Docking System for Mapping and Detecting Fish Types in the Sea&quot;</em>.</li>
                  </ul>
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
                  whileHover={{
                    scale: 1.04,
                    boxShadow: "0 0 22px rgba(203, 239, 108, 0.48)",
                  }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    background: "#CBEF6C",
                    color: "#121212",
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
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.14)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)")}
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
