"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
  const { t } = useLanguage();
  const cv = t.cv;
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
                  {cv.headerTitle}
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
                  {cv.viewOnlyBadge}
                </span>
              </div>
              <button
                onClick={onClose}
                aria-label={cv.closeAria}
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
                    {cv.location}
                  </div>
                </div>

                {/* ── SUMMARY ── */}
                <div>
                  <p style={{ color: "rgba(245, 245, 247, 0.85)", fontSize: "0.85rem", lineHeight: 1.7, textAlign: "justify" }}>
                    {cv.summaryPrefix}<strong style={{ color: "#CBEF6C" }}>{cv.summaryGpa}</strong>{cv.summarySuffix}
                  </p>
                </div>

                {/* ── WORK EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "1rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      {cv.workExperienceTitle}
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    {/* PT Sharp */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>
                          PT SHARP Electronics Indonesia <span style={{ fontWeight: 400, color: "rgba(245,245,247,0.58)" }}>{cv.sharpLocation}</span>
                        </span>
                        <span style={{ color: "#A5A1F5", fontSize: "0.8rem", fontWeight: 600 }}>{cv.sharpPeriod}</span>
                      </div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        {cv.sharpRole}
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        {cv.sharpBullets.map((b, i) => (
                          <li key={i}>
                            {b} {i === 0 && <em>{cv.sharpThesisTag}</em>}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* PT Petrokimia Gresik */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>
                          PT Petrokimia Gresik <span style={{ fontWeight: 400, color: "rgba(245,245,247,0.58)" }}>{cv.petroLocation}</span>
                        </span>
                        <span style={{ color: "#A5A1F5", fontSize: "0.8rem", fontWeight: 600 }}>{cv.petroPeriod}</span>
                      </div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.82rem", marginBottom: "0.5rem" }}>
                        {cv.petroRole}
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.65, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        {cv.petroBullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── EDUCATION LEVEL ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.75rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      {cv.educationTitle}
                    </h2>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap" }}>
                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.9rem" }}>Institut Teknologi Sepuluh Nopember</div>
                      <div style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", marginTop: 2 }}>
                        {cv.educationDegree} <em style={{ color: "#F7C46C" }}>{cv.educationGpa}</em>
                      </div>
                    </div>
                    <span style={{ color: "#A5A1F5", fontSize: "0.8rem", fontWeight: 600 }}>{cv.educationPeriod}</span>
                  </div>
                </div>

                {/* ── RESEARCH PROJECT ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "1rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      {cv.researchTitle}
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        {cv.researchArsyTitle}
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        {cv.researchArsyBullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        {cv.researchShmsTitle}
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        {cv.researchShmsBullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem", marginBottom: "0.4rem" }}>
                        {cv.researchHvacTitle}
                      </div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.78)", fontSize: "0.82rem", lineHeight: 1.6, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                        {cv.researchHvacBullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── FREELANCE & CREATIVE EXPERIENCES ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      {cv.freelanceTitle}
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.82rem", color: "rgba(245, 245, 247, 0.78)", lineHeight: 1.6 }}>
                    <div>
                      <strong style={{ color: "#F5F5F7" }}>{cv.freelanceWebRole}</strong>{cv.freelanceWebDesc}
                    </div>
                    <div>
                      <strong style={{ color: "#F5F5F7" }}>{cv.freelanceVideoRole}</strong>{cv.freelanceVideoDesc}
                    </div>
                    <div>
                      <strong style={{ color: "#F5F5F7" }}>{cv.freelanceDesignRole}</strong>{cv.freelanceDesignDesc}
                    </div>
                  </div>
                </div>

                {/* ── ORGANISATION EXPERIENCES ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      {cv.orgTitle}
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>Badan Eksekutif Mahasiswa Institut Teknologi Sepuluh Nopember (BEM ITS)</span>
                        <span style={{ color: "#A5A1F5", fontSize: "0.78rem", fontWeight: 600 }}>{cv.bemPeriod}</span>
                      </div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>{cv.bemRole}</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        {cv.bemDesc}
                      </p>
                    </div>

                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
                        <span style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>Himpunan Mahasiswa Departemen Teknik Elektro Otomasi (HMDTEO)</span>
                        <span style={{ color: "#A5A1F5", fontSize: "0.78rem", fontWeight: 600 }}>{cv.hmdPeriod}</span>
                      </div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>{cv.hmdRole}</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        {cv.hmdDesc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* ── COMMITTEE EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      {cv.committeeTitle}
                    </h2>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>Future Energy Summit 2024 (FUTUREST) by SRE ITS</div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>{cv.futurestRole}</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        {cv.futurestDesc}
                      </p>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>INI LHO ITS! 2024</div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>{cv.inilhoRole}</div>
                      <p style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, lineHeight: 1.5 }}>
                        {cv.inilhoDesc}
                      </p>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>GERIGI ITS 2024</div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>{cv.gerigiRole}</div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, paddingLeft: "1.2rem", lineHeight: 1.5 }}>
                        {cv.gerigiBullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "0.875rem" }}>UKM EXPO ITS 2024</div>
                      <div style={{ color: "#F49B8B", fontStyle: "italic", fontSize: "0.8rem", marginBottom: 3 }}>{cv.ukmExpoRole}</div>
                      <ul style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.82rem", margin: 0, paddingLeft: "1.2rem", lineHeight: 1.5 }}>
                        {cv.ukmExpoBullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* ── SKILLS, ACHIEVEMENTS & OTHER EXPERIENCE ── */}
                <div>
                  <div style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.12)", paddingBottom: "0.35rem", marginBottom: "0.85rem" }}>
                    <h2 className="font-display" style={{ fontSize: "0.95rem", fontWeight: 800, color: "#CBEF6C", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                      {cv.skillsTitle}
                    </h2>
                  </div>

                  <ul style={{ color: "rgba(245, 245, 247, 0.8)", fontSize: "0.82rem", lineHeight: 1.7, paddingLeft: "1.25rem", margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <li><strong style={{ color: "#F5F5F7" }}>{cv.languagesLabel}</strong>{cv.languagesValue}</li>
                    <li><strong style={{ color: "#F5F5F7" }}>{cv.softSkillsLabel}</strong>{cv.softSkillsValue}</li>
                    <li><strong style={{ color: "#F5F5F7" }}>{cv.hardSkillsLabel}</strong>{cv.hardSkillsValue}</li>
                    <li><strong style={{ color: "#F5F5F7" }}>{cv.pblLabel}</strong>{cv.pblValue}</li>
                    <li><strong style={{ color: "#F5F5F7" }}>{cv.achievementLabel}</strong>{cv.achievementPrefix}<em>{cv.achievementQuote}</em>.</li>
                    <li><strong style={{ color: "#F5F5F7" }}>{cv.participantLabel}</strong>{cv.participantPrefix}<em>{cv.participantQuote}</em>.</li>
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
                {cv.footerNote}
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
                  <span>{cv.printBtn}</span>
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
                  {cv.closeBtn}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
