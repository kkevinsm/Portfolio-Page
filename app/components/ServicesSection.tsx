"use client";

import { motion } from "framer-motion";

const services = [
  {
    id: "plc-programming",
    icon: "⚡",
    title: "PLC Programming",
    desc: "Expertise in Mitsubishi FX-Series PLCs, GX Works3, and industrial sequence logic design for manufacturing automation.",
    tags: ["Mitsubishi FX", "GX Works3", "Sequence Logic"],
    iconBg: "rgba(59, 130, 246, 0.15)",
    iconBorder: "rgba(59, 130, 246, 0.25)",
  },
  {
    id: "hmi-scada",
    icon: "🖥️",
    title: "HMI & SCADA Dev",
    desc: "Creating intuitive operator interfaces and real-time monitoring dashboards for industrial process control and visualization.",
    tags: ["SCADA", "Node-RED", "HMI Design"],
    iconBg: "rgba(20, 184, 166, 0.15)",
    iconBorder: "rgba(20, 184, 166, 0.25)",
  },
  {
    id: "fullstack-web",
    icon: "🌐",
    title: "Full-Stack Web",
    desc: "Developing robust web applications and company profiles using Laravel, React, and modern JavaScript frameworks.",
    tags: ["Laravel", "React", "Next.js"],
    iconBg: "rgba(99, 102, 241, 0.15)",
    iconBorder: "rgba(99, 102, 241, 0.25)",
  },
  {
    id: "machine-learning",
    icon: "🤖",
    title: "Machine Learning",
    desc: "Implementing LSTM Autoencoders for predictive maintenance, anomaly detection, and data-driven quality assurance systems.",
    tags: ["LSTM", "PyTorch", "Anomaly Detection"],
    iconBg: "rgba(168, 85, 247, 0.15)",
    iconBorder: "rgba(168, 85, 247, 0.25)",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative">
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(to right, transparent, rgba(73,135,164,0.4), transparent)",
        }}
      />

      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
            <span style={{ color: "#4987A4", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              What I Do
            </span>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Services &{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Expertise
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "1rem", maxWidth: "36rem", margin: "1rem auto 0" }}>
            From factory floors to web servers — I engineer end-to-end solutions
            that connect physical and digital worlds.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="four-col-grid">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 30px rgba(73,135,164,0.2)",
              }}
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "1rem",
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                transition: "border-color 0.3s",
                cursor: "default",
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "0.75rem",
                  background: service.iconBg,
                  border: `1px solid ${service.iconBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.4rem",
                }}
              >
                {service.icon}
              </div>

              <div>
                <h3 className="text-white font-bold text-lg mb-2">{service.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.875rem", lineHeight: 1.7 }}>
                  {service.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {service.tags.map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#4987A4", fontSize: "0.75rem", fontWeight: 600 }}>
                <span>Learn more</span>
                <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
