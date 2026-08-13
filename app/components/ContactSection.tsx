"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "dcdb837b-8e47-4ecc-9c30-74d371ae5885",
          name: formState.name,
          email: formState.email,
          message: formState.message,
          from_name: formState.name,
          subject: `[Portfolio Message] New inquiry from ${formState.name}`,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setErrorMessage(data.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      setErrorMessage("Something went wrong. Please check your internet connection.");
    } finally {
      setIsSending(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "0.75rem",
    padding: "12px 16px",
    color: "white",
    fontSize: "0.875rem",
    width: "100%",
    outline: "none",
    fontFamily: "Poppins, sans-serif",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    color: "rgba(255,255,255,0.55)",
    fontSize: "0.7rem",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: 6,
    display: "block",
  };

  const glassCard: React.CSSProperties = {
    background: "rgba(255,255,255,0.04)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "1rem",
  };

  return (
    <section id="contact" className="bg-contact" style={{ paddingTop: "6rem", paddingBottom: "6rem", position: "relative" }}>
      <div
        style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 1,
          background: "linear-gradient(to right, transparent, rgba(73,135,164,0.4), transparent)",
        }}
      />

      <div className="section-container">
        {/* Header */}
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
              Get In Touch
            </span>
            <span style={{ width: 32, height: 1, background: "#4987A4", display: "inline-block" }} />
          </div>
          <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "white", lineHeight: 1.3 }}>
            Let&apos;s{" "}
            <span style={{ backgroundImage: "linear-gradient(to right, #4987A4, #D3EBF9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Work Together
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", marginTop: "1rem", maxWidth: "36rem", margin: "1rem auto 0" }}>
            Whether it&apos;s an automation challenge, a web project, or a machine
            learning problem — I&apos;m ready to collaborate.
          </p>
        </motion.div>

        <div style={{ maxWidth: "44rem", margin: "0 auto" }}>
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(16px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: "100%" }}
          >
            <div style={{ ...glassCard, padding: "2rem" }}>
              <h3 style={{ color: "white", fontWeight: 700, fontSize: "1.1rem", marginBottom: "1.5rem" }}>
                Send a Message
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: "center", padding: "3rem 0" }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: 16 }}>🎉</div>
                  <div style={{ color: "#D3EBF9", fontWeight: 700, fontSize: "1.2rem", marginBottom: 8 }}>Success! Your message has been sent.</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem" }}>Thank you for reaching out. I&apos;ll get back to you soon.</div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  {errorMessage && (
                    <div
                      style={{
                        background: "rgba(239, 68, 68, 0.15)",
                        border: "1px solid rgba(239, 68, 68, 0.3)",
                        color: "#fca5a5",
                        padding: "10px 14px",
                        borderRadius: "0.5rem",
                        fontSize: "0.8rem",
                      }}
                    >
                      ⚠️ {errorMessage}
                    </div>
                  )}

                  <div>
                    <label htmlFor="contact-name" style={labelStyle}>Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your full name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                      disabled={isSending}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" style={labelStyle}>Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                      disabled={isSending}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" style={labelStyle}>Message</label>
                    <textarea
                      id="contact-message"
                      placeholder="Tell me about your project or opportunity..."
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      required
                      disabled={isSending}
                      style={{ ...inputStyle, resize: "none" }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    id="send-message-btn"
                    disabled={isSending}
                    whileHover={!isSending ? { scale: 1.02, boxShadow: "0 0 20px rgba(73,135,164,0.4)" } : {}}
                    whileTap={!isSending ? { scale: 0.98 } : {}}
                    style={{
                      background: isSending ? "rgba(73,135,164,0.5)" : "#4987A4",
                      color: "white",
                      fontWeight: 700,
                      padding: "14px",
                      borderRadius: "0.75rem",
                      fontSize: "0.9rem",
                      border: "none",
                      cursor: isSending ? "not-allowed" : "pointer",
                      fontFamily: "Poppins, sans-serif",
                      marginTop: 8,
                      transition: "all 0.2s",
                    }}
                  >
                    {isSending ? "Sending..." : "Send Message →"}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
