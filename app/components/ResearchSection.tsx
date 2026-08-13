"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const listItems = [
  {
    icon: "🔍",
    title: "Anomaly Detection System",
    desc: "Developing anomaly detection systems for Auto Bellow Machines using Servo 1 (Datum Servo) torque profiles analyzed by LSTM Autoencoders at PT Sharp Electronics Indonesia.",
  },
  {
    icon: "🔧",
    title: "Field Instrument Maintenance",
    desc: "Actively supporting field technicians with instrument calibration, transmitter troubleshooting, and control loop tuning at PT Petrokimia Gresik.",
  },
  {
    icon: "📡",
    title: "Data Acquisition Pipelines",
    desc: "Integration of modern data acquisition pipelines in manufacturing environments using SLMP/MC Protocol for real-time PLC data extraction and visualization.",
  },
];

export default function ResearchSection() {
  return (
    <section id="research" className="py-24 relative overflow-hidden">
      <div
        style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 1,
          background: "linear-gradient(to right, transparent, rgba(73,135,164,0.4), transparent)",
        }}
      />

      {/* Background glow */}
      <div
        style={{
          position: "absolute", top: "50%", left: "25%", transform: "translateY(-50%)",
          width: "24rem", height: "24rem", background: "rgba(73,135,164,0.07)",
          borderRadius: "50%", filter: "blur(80px)", pointerEvents: "none",
        }}
      />

      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
            <span style={{ color: "#4987A4", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Field Experience
            </span>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Industrial Research &{" "}
            <span style={{ backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Field Experience
            </span>
          </h2>
        </motion.div>

        <div className="two-col-grid">
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            style={{ position: "relative" }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "1rem",
                overflow: "hidden",
                aspectRatio: "4/3",
                position: "relative",
              }}
            >
              <Image
                src="/images/industrial_plc_hero.png"
                alt="Industrial PLC control panel"
                fill
                className="object-cover"
                style={{ opacity: 0.88 }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(26,67,90,0.65) 0%, transparent 60%)" }} />

              {/* Overlay badge */}
              <div
                style={{
                  position: "absolute", bottom: 16, left: 16,
                  background: "rgba(0,0,0,0.5)", backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "0.75rem", padding: "8px 14px",
                }}
              >
                <div style={{ color: "#D3EBF9", fontSize: "0.75rem", fontWeight: 600 }}>PT Sharp Electronics Indonesia</div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.65rem" }}>Anomaly Detection Research</div>
              </div>
            </div>

            {/* Floating stat */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              style={{
                position: "absolute", bottom: -16, right: -16,
                background: "rgba(10,25,35,0.85)", backdropFilter: "blur(12px)",
                border: "1px solid rgba(73,135,164,0.5)",
                borderRadius: "0.75rem", padding: "12px 18px",
                boxShadow: "0 0 20px rgba(73,135,164,0.25)",
              }}
            >
              <div style={{ color: "#D3EBF9", fontWeight: 800, fontSize: "1.5rem" }}>96.2%</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.7rem" }}>LSTM Accuracy</div>
            </motion.div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold text-white">
              Anomaly Detection & Field Maintenance
            </h3>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", lineHeight: 1.8 }}>
              Real-world industrial experience combining deep learning research
              with hands-on field instrumentation and control system work at
              leading Indonesian manufacturing companies.
            </p>

            {/* List items */}
            <div className="flex flex-col gap-4">
              {listItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  whileHover={{ x: 4 }}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "0.75rem",
                    padding: "1rem",
                    display: "flex",
                    gap: "1rem",
                    transition: "border-color 0.3s",
                  }}
                >
                  <div
                    style={{
                      width: 40, height: 40, flexShrink: 0, borderRadius: "0.5rem",
                      background: "rgba(73,135,164,0.2)",
                      border: "1px solid rgba(73,135,164,0.3)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "1rem",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ color: "white", fontWeight: 600, fontSize: "0.875rem", marginBottom: 4 }}>{item.title}</div>
                    <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.775rem", lineHeight: 1.65 }}>{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Company badges */}
            <div className="flex gap-3 flex-wrap">
              {["PT Sharp Electronics Indonesia", "PT Petrokimia Gresik"].map((company) => (
                <span
                  key={company}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(73,135,164,0.3)",
                    color: "#D3EBF9",
                    fontSize: "0.75rem",
                    padding: "6px 14px",
                    borderRadius: 999,
                    fontWeight: 500,
                  }}
                >
                  🏭 {company}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
