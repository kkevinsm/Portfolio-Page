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
    } catch {
      setErrorMessage("Something went wrong. Please check your internet connection.");
    } finally {
      setIsSending(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    background: "#1B1B21",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    borderRadius: "0.9rem",
    padding: "13px 16px",
    color: "#F5F5F7",
    fontSize: "0.9rem",
    width: "100%",
    fontFamily: "var(--font-body)",
    transition: "border-color 0.2s, background-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    color: "rgba(245, 245, 247, 0.72)",
    fontSize: "0.75rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    marginBottom: 7,
    display: "block",
  };

  return (
    <section
      id="contact"
      className="bg-contact"
      style={{ paddingTop: "6.5rem", paddingBottom: "6.5rem", position: "relative" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(203, 239, 108, 0.36), transparent)",
        }}
      />

      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: "center", marginBottom: "3.75rem" }}
        >
          <span
            className="font-condensed"
            style={{
              display: "inline-block",
              color: "#CBEF6C",
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: "0.65rem",
            }}
          >
            Get In Touch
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
            Let&apos;s <span style={{ color: "#CBEF6C" }}>Work Together</span>
          </h2>
          <p
            style={{
              color: "rgba(245, 245, 247, 0.65)",
              marginTop: "0.85rem",
              maxWidth: "35rem",
              marginLeft: "auto",
              marginRight: "auto",
              fontSize: "0.92rem",
              lineHeight: 1.65,
            }}
          >
            Whether it&apos;s an industrial automation challenge, a web application, or a machine learning problem, send a message below.
          </p>
        </motion.div>

        <div style={{ maxWidth: "44rem", margin: "0 auto", position: "relative" }}>
          {/* Diffused Spectral Halo */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-8px",
              borderRadius: "1.85rem",
              background:
                "linear-gradient(135deg, rgba(165,161,245,0.4) 0%, rgba(203,239,108,0.35) 52%, rgba(244,155,139,0.38) 100%)",
              filter: "blur(24px)",
              opacity: 0.45,
              pointerEvents: "none",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 26, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "relative",
              padding: "1.5px",
              borderRadius: "1.5rem",
              background:
                "linear-gradient(135deg, rgba(165,161,245,0.5), rgba(203,239,108,0.45), rgba(244,155,139,0.45))",
            }}
          >
            <div
              style={{
                background: "#131317",
                borderRadius: "calc(1.5rem - 1.5px)",
                padding: "2.25rem",
                boxShadow: "0 28px 60px -18px rgba(0, 0, 0, 0.78)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.5rem",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                <h3
                  className="font-display"
                  style={{ color: "#F5F5F7", fontWeight: 700, fontSize: "1.2rem" }}
                >
                  Send a Message
                </h3>
                <span
                  className="font-condensed"
                  style={{
                    color: "rgba(245, 245, 247, 0.5)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  Direct Inbox
                </span>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  role="status"
                  style={{
                    textAlign: "center",
                    padding: "2.75rem 1rem",
                    background: "rgba(203, 239, 108, 0.08)",
                    border: "1px solid rgba(203, 239, 108, 0.35)",
                    borderRadius: "1.1rem",
                  }}
                >
                  <div
                    className="font-display"
                    style={{ color: "#CBEF6C", fontWeight: 800, fontSize: "1.3rem", marginBottom: 8 }}
                  >
                    Message sent
                  </div>
                  <div style={{ color: "rgba(245, 245, 247, 0.75)", fontSize: "0.9rem" }}>
                    Thank you for reaching out. I will get back to you soon.
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  {errorMessage && (
                    <div
                      role="alert"
                      style={{
                        background: "rgba(244, 155, 139, 0.14)",
                        border: "1px solid rgba(244, 155, 139, 0.45)",
                        color: "#F49B8B",
                        padding: "11px 14px",
                        borderRadius: "0.75rem",
                        fontSize: "0.84rem",
                        fontWeight: 500,
                      }}
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div>
                    <label htmlFor="contact-name" className="font-condensed" style={labelStyle}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your Name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                      disabled={isSending}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="font-condensed" style={labelStyle}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="email@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                      disabled={isSending}
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="font-condensed" style={labelStyle}>
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      placeholder="Share details about your project or inquiry..."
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
                    whileHover={!isSending ? { scale: 1.015, boxShadow: "0 0 26px rgba(203, 239, 108, 0.45)" } : {}}
                    whileTap={!isSending ? { scale: 0.985 } : {}}
                    style={{
                      background: isSending ? "rgba(203, 239, 108, 0.45)" : "#CBEF6C",
                      color: "#121212",
                      fontWeight: 700,
                      padding: "14px 24px",
                      borderRadius: 9999,
                      fontSize: "0.92rem",
                      border: "1px solid rgba(203, 239, 108, 0.7)",
                      cursor: isSending ? "not-allowed" : "pointer",
                      fontFamily: "var(--font-body)",
                      marginTop: 6,
                      transition: "all 0.2s",
                    }}
                  >
                    {isSending ? "Sending message..." : "Send Message"}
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
