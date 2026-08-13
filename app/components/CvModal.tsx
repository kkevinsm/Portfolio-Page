"use client";

import { motion, AnimatePresence } from "framer-motion";
import { span } from "framer-motion/client";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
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
            background: "rgba(8, 20, 30, 0.88)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "5.5rem 1.25rem 1.5rem 1.25rem",
            overflowY: "auto",
          }}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "54rem",
              maxHeight: "calc(100vh - 7rem)",
              background: "#0D222F",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "1.25rem",
              boxShadow: "0 30px 90px rgba(0, 0, 0, 0.7)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Modal Top Header Bar */}
            <div
              style={{
                padding: "0.9rem 1.5rem",
                background: "rgba(255, 255, 255, 0.03)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
                gap: "1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span style={{ fontSize: "1rem" }}>📄</span>
                <span style={{ color: "#D3EBF9", fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.02em" }}>
                  Curriculum Vitae — ATS Preview
                </span>
                <span
                  style={{
                    background: "rgba(73, 135, 164, 0.25)",
                    border: "1px solid rgba(73, 135, 164, 0.45)",
                    color: "#D3EBF9",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: "9999px",
                    marginLeft: "0.4rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  View Only
                </span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close CV Modal"
                style={{
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  color: "rgba(255, 255, 255, 0.8)",
                  width: "32px",
                  height: "32px",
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
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)";
                }}
              >
                ✕
              </button>
            </div>

            {/* Scrollable Document Container */}
            <div
              style={{
                padding: "2.5rem 2.25rem",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "2rem",
                background: "linear-gradient(to bottom, #0D222F, #0A1B25)",
              }}
            >
              {/* Document Paper Container */}
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.07)",
                  borderRadius: "1rem",
                  padding: "2rem 2.25rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.75rem",
                  boxShadow: "inset 0 0 30px rgba(0,0,0,0.2)",
                }}
              >
                {/* ── HEADER SECTION ── */}
                <div style={{ textAlign: "center", borderBottom: "2px solid rgba(73, 135, 164, 0.4)", paddingBottom: "1.25rem" }}>
                  <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#ffffff", letterSpacing: "0.06em", marginBottom: "0.6rem" }}>
                    KEVIN SAFRISAL MAULANA
                  </h1>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "0.75rem",
                      color: "rgba(255, 255, 255, 0.8)",
                      fontSize: "0.82rem",
                      fontWeight: 500,
                    }}
                  >
                    <span>📱 +62 821 3260 9848</span>
                    <span>|</span>
                    <a href="mailto:kevinsafrisal@gmail.com" style={{ color: "#D3EBF9", textDecoration: "none" }}>
                      kevinsafrisal@gmail.com
                    </a>
                    <span>|</span>
                    <a href="https://www.linkedin.com/in/kevinsafrisal/" target="_blank" rel="noreferrer" style={{ color: "#D3EBF9", textDecoration: "none" }}>
                      linkedin.com/in/kevinsafrisal
                    </a>
                    <span>|</span>
                    <a href="https://github.com/kkevinsm" target="_blank" rel="noreferrer" style={{ color: "#D3EBF9", textDecoration: "none" }}>
                      github.com/kkevinsm
                    </a>
                  </div>
                  <div style={{ color: "rgba(255, 255, 255, 0.55)", fontSize: "0.8rem", marginTop: "0.4rem" }}>
                    📍 Surabaya, Indonesia
                  </div>
                </div>

                {/* ── SUMMARY ── */}
                <div>
                  <p style={{ color: "rgba(255, 255, 255, 0.85)", fontSize: "0.85rem", lineHeight: 1.7, textAlign: "justify" }}>
                    A highly motivated last-year Electrical Automation Engineering student with a <strong>GPA of 3.51</strong>, passionate about industrial automation, IoT Integration, and Technology Innovation. Complemented by strong capabilities in full-stack web development. Successfully developing various projects involving smart system, PLCs, SCADA, microcontrollers, and web applications. Experienced as a committee member and active participant in organizational activities. Adept at complex problem-solving, critical thinking, and collaborating in multidisciplinary teams to drive impactful technological innovations.
                  </p>
                </div>

                {/* ── WORK EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.15)", paddingBottom: "0.35rem", marginBottom: "1rem" }}>
                    <h2 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#D3EBF9", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      WORK EXPERIENCE
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    {/* PT Sharp */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.9rem" }}>
                          PT SHARP Electronics Indonesia <span style={{ fontWeight: 400, color: "rgba(255,255,255,0.6)" }}>(Karawang, West Java)</span>
                        </span>
                        <span style={{ color: "#4987A4", fontSize: "0.8rem", fontWeight: 600 }}>Nov 2025 – Feb 2026</span>
                      </div>
                      <div style={{ color: "#D3EBF9", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        Production Engineering (Internship & Thesis)
                      </div>
                      <ul style={{ color: "rgba(255, 255, 255, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <li>Developed a Quality Prediction System Based on Torque Profiles Analysis at Auto Bellow Machine using Deep Learning (LSTM Autoencoders) Method. <em>(Thesis)</em></li>
                        <li>Engineered a Centralized Production Monitoring System dashboard using Node-RED and .NET Framework, enabling real-time visualization of manufacturing operations and critical factory floor data.</li>
                        <li>Integrated 22 PLCs and HMIs across multiple workstations utilizing TCP-based communication protocols to fulfill the networking and data transmission requirements of the centralized monitoring project.</li>
                        <li>Established robust Industrial IoT data pipelines to interface Mitsubishi PLCs with the web platform, ensuring reliable data streaming and connectivity of key process parameters.</li>
                      </ul>
                    </div>

                    {/* PT Petrokimia Gresik */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.9rem" }}>
                          PT Petrokimia Gresik <span style={{ fontWeight: 400, color: "rgba(255,255,255,0.6)" }}>(Gresik, East Java)</span>
                        </span>
                        <span style={{ color: "#4987A4", fontSize: "0.8rem", fontWeight: 600 }}>May 2025 – Aug 2025</span>
                      </div>
                      <div style={{ color: "#D3EBF9", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        Instrumentation Maintenance Engineering (Internship)
                      </div>
                      <ul style={{ color: "rgba(255, 255, 255, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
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
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.15)", paddingBottom: "0.35rem", marginBottom: "0.75rem" }}>
                    <h2 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#D3EBF9", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      EDUCATION LEVEL
                    </h2>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap" }}>
                    <div>
                      <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.9rem" }}>Institut Teknologi Sepuluh Nopember</div>
                      <div style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "0.82rem", marginTop: 2 }}>
                        Diploma 4 of Automation Electrical Engineering, <em>GPA 3.51/4.00</em>
                      </div>
                    </div>
                    <span style={{ color: "#4987A4", fontSize: "0.8rem", fontWeight: 600 }}>July 2022 – Sep 2026</span>
                  </div>
                </div>

                {/* ── RESEARCH PROJECT ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.15)", paddingBottom: "0.35rem", marginBottom: "1rem" }}>
                    <h2 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#D3EBF9", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      RESEARCH PROJECT
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                    <div>
                      <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        Development ARSY B MK II For PT PERTAMINA Trans Kontinental (Remote Controlled Buoy)
                      </div>
                      <ul style={{ color: "rgba(255, 255, 255, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <li>Re-designed and built a more ergonomic and feature-upgraded Remote Controller using 3D printing, successfully reducing remote controller weight by 30%.</li>
                        <li>Maintenance of the ARSY B MARK II&apos;s hull and propulsion mechanism.</li>
                        <li>Integrated a vision camera feature to facilitate more precise control.</li>
                        <li>Adding an automatic return to home feature for efficient control.</li>
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        Building Structural Health Monitoring System
                      </div>
                      <ul style={{ color: "rgba(255, 255, 255, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <li>Developed a monitoring framework that allows the collection and analysis of structural data in real-time, successfully detecting 95% of structural anomalies during initial testing.</li>
                        <li>Implemented an early warning system to notify relevant stakeholders of potential structural issues.</li>
                        <li>Developed a responsive website utilizing Laravel, ReactJS, and Socket.IO to enable real-time monitoring with a latency as low as 200 milliseconds.</li>
                        <li>Designed custom enclosures for all sensors utilized in the project, implemented using 3D printing technology to ensure precision, functionality, and durability.</li>
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        CCTV Thermal for Automation HVAC (Heating, Ventilation, and Air Conditioning)
                      </div>
                      <ul style={{ color: "rgba(255, 255, 255, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        <li>Designed an advanced thermal imaging system for precise temperature measurement across different zones within a room.</li>
                        <li>Developed an intelligent air conditioning control system utilizing real-time temperature data, optimizing AC energy consumption by up to 20% based on real-time data.</li>
                        <li>Designed and developed a web application enabling seamless data transmission, providing users with intuitive tools to monitor temperatures and adjust settings effortlessly.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── FREELANCE & CREATIVE EXPERIENCES ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.15)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#D3EBF9", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      FREELANCE EXPERIENCES
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.82rem", color: "rgba(255, 255, 255, 0.78)", lineHeight: 1.6 }}>
                    <div>
                      <strong style={{ color: "#ffffff" }}>Freelance Web Developer:</strong> As a freelance full-stack web developer, I have extensive experience in creating websites for company profiles, developing an online voting platform for an organization, and building sensor monitoring websites. I am proficient in utilizing frameworks such as Laravel and ReactJS to create dynamic, functional, and responsive web applications.
                    </div>
                    <div>
                      <strong style={{ color: "#ffffff" }}>Freelance Video Editor and Photographer:</strong> Specialized in capturing and editing high-quality visuals for various projects, including events, promotional content, and creative campaigns using professional cameras, stabilizers, and drones.
                    </div>
                    <div>
                      <strong style={{ color: "#ffffff" }}>Freelance Graphic Designer:</strong> Created visually compelling designs for branding, marketing materials, and digital content utilizing industry-standard design tools.
                    </div>
                  </div>
                </div>

                {/* ── ORGANISATION EXPERIENCES ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.15)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#D3EBF9", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      ORGANISATION EXPERIENCES
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <span style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.875rem" }}>Badan Eksekutif Mahasiswa Institut Teknologi Sepuluh Nopember (BEM ITS)</span>
                        <span style={{ color: "#4987A4", fontSize: "0.78rem", fontWeight: 600 }}>Nov 2023 – Nov 2024</span>
                      </div>
                      <div style={{ color: "#D3EBF9", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Strategic Communication Ministry</div>
                      <p style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Produced 15 pieces of engaging content per month for BEM ITS campaigns across platforms such as Instagram and YouTube, significantly increasing audience engagement by 50%.
                      </p>
                    </div>

                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <span style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.875rem" }}>Himpunan Mahasiswa Departemen Teknik Elektro Otomasi (HMDTEO)</span>
                        <span style={{ color: "#4987A4", fontSize: "0.78rem", fontWeight: 600 }}>Oct 2023 – Oct 2024</span>
                      </div>
                      <div style={{ color: "#D3EBF9", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Public Relation (Media department)</div>
                      <p style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Responsible for content publication and handling media-related needs for HMDTEO, ensuring effective communication and maintaining a positive public image.
                      </p>
                    </div>
                  </div>
                </div>

                {/* ── COMMITTEE EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.15)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#D3EBF9", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      COMMITTEE EXPERIENCE
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <div>
                      <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.875rem" }}>Future Energy Summit 2024 (FUTUREST) by SRE ITS</div>
                      <div style={{ color: "#D3EBF9", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Manager of Media Production Division</div>
                      <p style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Led a team of 8 people in the planning, coordination, and execution of visual content and media production for an event successfully attended by 1500+ participants.
                      </p>
                    </div>

                    <div>
                      <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.875rem" }}>INI LHO ITS! 2024</div>
                      <div style={{ color: "#D3EBF9", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Media Production Division</div>
                      <p style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        Executed all aspects of content marketing for the event, including handling camera operations and editing to produce high-quality, engaging promotional materials.
                      </p>
                    </div>

                    <div>
                      <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.875rem" }}>GERIGI ITS 2024</div>
                      <div style={{ color: "#D3EBF9", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Media Production Division</div>
                      <ul style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "0.82rem", margin: 0, paddingLeft: "1.2rem", lineHeight: 1.5 }}>
                        <li>Editor for the event after-movie on YouTube, garnering over 26,000 views through engaging storytelling.</li>
                        <li>Served as editor, content director, and camera operator overseeing visual creative direction.</li>
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.875rem" }}>UKM EXPO ITS 2024</div>
                      <div style={{ color: "#D3EBF9", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>Staff of Creative Documentation Division</div>
                      <ul style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "0.82rem", margin: 0, paddingLeft: "1.2rem", lineHeight: 1.5 }}>
                        <li>Director for a short movie series campaign (script development, directing on-set production, managing cast & crew).</li>
                        <li>Camera operator and video editor, managing drone operations during events.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── SKILLS, ACHIEVEMENTS & OTHER EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.15)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#D3EBF9", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      SKILLS, ACHIEVEMENTS & OTHER EXPERIENCE
                    </h2>
                  </div>

                  <ul style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.82rem", lineHeight: 1.7, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <li><strong style={{ color: "#ffffff" }}>Languages:</strong> Indonesia (Native proficiency), English (TOEFL score 477).</li>
                    <li><strong style={{ color: "#ffffff" }}>Soft Skills:</strong> Collaborative, Leadership, Project Management, Problem solver, Critical thinking, Adaptable.</li>
                    <li><strong style={{ color: "#ffffff" }}>Hard Skills:</strong> Web Development Frontend/Backend (HTML, CSS, JS, PHP, Laravel, React), PLC Programming, SCADA, Automation/IoT Programming (C, C++, C#), Python Programming, Embedded System, 3D Design (Autodesk Fusion), Adobe Creative Software, Microsoft Office Software.</li>
                    <li><strong style={{ color: "#ffffff" }}>Project-based Learning (College):</strong> Mobile Robot Vacuum Cleaner, Line Tracer Analog Robot.</li>
                    <li><strong style={{ color: "#ffffff" }}>Achievement:</strong> 1st Winner — Final Project at High School with <em>&quot;Prototype Automatic Door Lock system using Mask and Thermal Detection Based on IoT for COVID19 Prevention&quot;</em>.</li>
                    <li><strong style={{ color: "#ffffff" }}>Participant:</strong> LIGA PKM VGK ITS 2024 with <em>&quot;AquaVision: Optimising Fish Catching with a Real-Time Integrated Subsea Docking System for Mapping and Detecting Fish Types in the Sea&quot;</em>.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Bottom Header Bar */}
            <div
              style={{
                padding: "0.85rem 1.75rem",
                background: "rgba(0, 0, 0, 0.25)",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
                gap: "1rem",
                flexWrap: "wrap",
              }}
            >
              <span style={{ color: "rgba(255, 255, 255, 0.45)", fontSize: "0.75rem" }}>
                🔒 Official ATS Resume Preview • Protected View Only
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <motion.a
                  href="/CV_Kevin_Safrisal_Maulana.pdf"
                  download="CV_Kevin_Safrisal_Maulana.pdf"
                  onClick={(e) => {
                    try {
                      window.print();
                    } catch { }
                  }}
                  whileHover={{
                    scale: 1.04,
                    boxShadow: "0 0 20px rgba(73, 135, 164, 0.5)",
                  }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    background: "linear-gradient(135deg, #4987A4 0%, #3a6f87 100%)",
                    color: "#ffffff",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    borderRadius: "9999px",
                    padding: "7px 18px",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    textDecoration: "none",
                    cursor: "pointer",
                    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.25)",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>Download</span>
                </motion.a>

                <button
                  onClick={onClose}
                  style={{
                    background: "rgba(255, 255, 255, 0.08)",
                    color: "#ffffff",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "9999px",
                    padding: "7px 20px",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.18)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)")}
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
