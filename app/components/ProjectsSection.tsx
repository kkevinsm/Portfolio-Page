"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    id: "project-anomaly-detection",
    title: "Auto Bellow Machine Anomaly Detection",
    desc: "Analyzing torque profiles using LSTM Autoencoders for predictive quality assurance and anomaly detection in servo-driven manufacturing at PT Sharp Electronics Indonesia.",
    tags: ["Machine Learning", "LSTM", "Mitsubishi MR-J4"],
    image: "/images/anomaly_detection_project.png",
    category: "Research",
    year: "2024",
    accentColor: "rgba(73,135,164,0.3)",
  },
  {
    id: "project-safari-karyu",
    title: "PT Safari Karyu Maju Web Profile",
    desc: "A fully deployed, responsive company profile website with modern UI/UX built using Laravel and MySQL. Clean architecture with admin panel.",
    tags: ["Laravel", "Web Dev", "Deployment"],
    image: "/images/web_profile_project.png",
    category: "Web",
    year: "2024",
    accentColor: "rgba(20,184,166,0.3)",
  },
  {
    id: "project-kuma",
    title: "KUMA Crowdfunding Platform",
    desc: "Developed business models and problem statements for a blockchain-based crowdfunding initiative. Presented at national FinTech hackathon competition.",
    tags: ["Blockchain", "Fintech", "Hackathon"],
    image: "/images/blockchain_crowdfunding.png",
    category: "Fintech",
    year: "2023",
    accentColor: "rgba(168,85,247,0.3)",
  },
  {
    id: "project-digitemp",
    title: "DIGITEMP",
    desc: "Digital templates and productivity tools featuring comprehensive STP (Segmentation, Targeting, Positioning) analysis framework for business strategy.",
    tags: ["Business", "Productivity", "STP Analysis"],
    image: "/images/digitemp_productivity.png",
    category: "Business",
    year: "2023",
    accentColor: "rgba(249,115,22,0.3)",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative">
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
        {/* Header */}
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
              Portfolio
            </span>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Featured{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Projects
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "1rem", maxWidth: "36rem", margin: "1rem auto 0" }}>
            A collection of work spanning industrial automation, machine learning,
            web development, and business innovation.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="four-col-grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              id={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "1rem",
                overflow: "hidden",
                transition: "all 0.3s ease",
                cursor: "default",
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  style={{ opacity: 0.85, transition: "transform 0.5s ease" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(135deg, ${project.accentColor} 0%, transparent 60%)`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(26,67,90,0.8) 0%, transparent 60%)",
                  }}
                />

                {/* Badges */}
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    background: "rgba(0,0,0,0.4)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 999,
                    padding: "2px 12px",
                    fontSize: "0.7rem",
                    color: "rgba(255,255,255,0.8)",
                    fontWeight: 500,
                  }}
                >
                  {project.category}
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    background: "rgba(0,0,0,0.4)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    borderRadius: 999,
                    padding: "2px 12px",
                    fontSize: "0.7rem",
                    color: "rgba(255,255,255,0.6)",
                    fontWeight: 500,
                  }}
                >
                  {project.year}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "1.25rem" }}>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>

                <h3 className="text-white font-bold text-base mb-2 leading-tight">
                  {project.title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.8rem", lineHeight: 1.7, marginBottom: "1rem" }}>
                  {project.desc}
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#D3EBF9", fontSize: "0.75rem", fontWeight: 600 }}>
                  <span>View Details</span>
                  <span>→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
