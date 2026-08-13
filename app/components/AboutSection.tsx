"use client";

import { motion } from "framer-motion";

const infoItems = [
  { label: "University", value: "Institut Teknologi Sepuluh Nopember (ITS)" },
  { label: "Major", value: "Automation Engineering" },
  { label: "Focus", value: "Industrial Automation, Deep Learning, Web Dev" },
  { label: "Location", value: "Surabaya / Karawang" },
];

const glassCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "1rem",
};

const gradientText: React.CSSProperties = {
  backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div
        style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 1,
          background: "linear-gradient(to right, transparent, rgba(73,135,164,0.4), transparent)",
        }}
      />

      <div className="section-container two-col-grid">
        {/* Left — Text */}
        <motion.div
          initial={{ opacity: 0, x: -30, filter: "blur(16px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
            <span style={{ color: "#4987A4", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              About Me
            </span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
            Merging{" "}
            <span style={{ color: "#D3EBF9" }}>Operational Technology</span>{" "}
            with{" "}
            <span style={gradientText}>Information Technology</span>
          </h2>

          <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontSize: "0.95rem" }}>
            Traditional manufacturing relies on isolated PLCs. I specialize in
            bridging this gap—connecting{" "}
            <span style={{ color: "#D3EBF9", fontWeight: 500 }}>Mitsubishi FX-series PLCs</span>{" "}
            and SCADA systems with modern web dashboards using{" "}
            <span style={{ color: "#D3EBF9", fontWeight: 500 }}>Node-RED</span> and{" "}
            <span style={{ color: "#D3EBF9", fontWeight: 500 }}>Laravel</span>.
          </p>

          <p style={{ color: "rgba(255,255,255,0.45)", lineHeight: 1.8, fontSize: "0.875rem" }}>
            With hands-on experience at PT Sharp Electronics Indonesia and
            field work at PT Petrokimia Gresik, I build systems that speak both
            the language of machines and the language of the web.
          </p>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-2 mt-2">
            {["Mitsubishi PLC", "GX Works3", "Node-RED", "Laravel", "SCADA", "LSTM"].map((tech) => (
              <span key={tech} className="tag-pill">{tech}</span>
            ))}
          </div>
        </motion.div>

        {/* Right — Info Card */}
        <motion.div
          initial={{ opacity: 0, x: 30, filter: "blur(16px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={glassCard}>
            {/* Card header */}
            <div
              style={{
                background: "rgba(73,135,164,0.12)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                padding: "1rem 1.5rem",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: "rgba(73,135,164,0.25)",
                  border: "1px solid rgba(73,135,164,0.4)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.1rem",
                }}
              >
                🎓
              </div>
              <div>
                <div style={{ color: "white", fontWeight: 600, fontSize: "0.9rem" }}>Academic Profile</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem" }}>Student Researcher</div>
              </div>
            </div>

            {/* Info items */}
            <div style={{ padding: "0 1.5rem" }}>
              {infoItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  style={{
                    padding: "1rem 0",
                    borderBottom: i < infoItems.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                  }}
                >
                  <div style={{ color: "#4987A4", fontSize: "0.7rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>
                    {item.label}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.875rem", fontWeight: 500 }}>
                    {item.value}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom accent */}
            <div style={{ margin: "0 1.5rem 1.5rem", padding: "1rem", borderRadius: "0.75rem", background: "rgba(73,135,164,0.1)", border: "1px solid rgba(73,135,164,0.2)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 2s infinite" }} />
                <span style={{ color: "#4ade80", fontSize: "0.8rem", fontWeight: 500 }}>Open to Opportunities</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.75rem", lineHeight: 1.6 }}>
                Actively looking for internships and project collaborations in
                industrial automation and web engineering.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
