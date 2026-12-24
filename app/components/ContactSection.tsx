"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useCanHover } from "../hooks/useCanHover";

const contactChannels = [
  {
    id: "email",
    label: "DIRECT EMAIL",
    value: "kevinsafrisal@gmail.com",
    href: "mailto:kevinsafrisal@gmail.com",
    external: false,
    icon: (
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LINKEDIN PROFESSIONAL",
    value: "linkedin.com/in/kevinsafrisal",
    href: "https://www.linkedin.com/in/kevinsafrisal/",
    external: true,
    icon: (
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GITHUB REPOSITORIES",
    value: "github.com/kkevinsm",
    href: "https://github.com/kkevinsm",
    external: true,
    icon: (
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
];

export default function ContactSection() {
  const canHover = useCanHover();
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const handleSecretRareClaim = (event: Event) => {
      const custom = event as CustomEvent<{ message?: string }>;
      const preset =
        custom.detail?.message ||
        "Hi Kevin! I just pulled your Secret Rare 003/002 ★ (Kevin · The Architect) card from your booster pack — let's connect!";
      setSubmitted(false);
      setFormState((prev) => ({ ...prev, message: preset }));
    };
    window.addEventListener("portfolio:claim-secret-rare", handleSecretRareClaim);
    return () =>
      window.removeEventListener("portfolio:claim-secret-rare", handleSecretRareClaim);
  }, []);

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
      className="bg-contact section-pad"
      style={{ position: "relative" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.14), transparent)",
        }}
      />

      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "3.25rem" }}
        >
          <span
            className="font-condensed"
            style={{
              display: "inline-block",
              color: "rgba(245, 245, 247, 0.55)",
              fontSize: "0.82rem",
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
            Let&apos;s <span style={{ color: "rgba(245, 245, 247, 0.55)" }}>Work Together</span>
          </h2>
          <p
            style={{
              color: "rgba(245, 245, 247, 0.65)",
              marginTop: "0.75rem",
              maxWidth: "36rem",
              fontSize: "0.92rem",
              lineHeight: 1.65,
            }}
          >
            Whether it&apos;s an industrial automation challenge, a web application, or a machine learning problem, reach out directly or send a message.
          </p>
        </motion.div>

        {/* 2-Column Split: Left 3 Contact Channel Cards | Right Message Form */}
        <div className="contact-grid">
          {/* Left Column: 3 Direct Contact Cards + Location/Timezone */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {contactChannels.map((ch) => (
              <motion.a
                key={ch.id}
                data-snow
                href={ch.href}
                target={ch.external ? "_blank" : undefined}
                rel={ch.external ? "noopener noreferrer" : undefined}
                whileHover={
                  canHover
                    ? {
                        borderColor: "rgba(255, 255, 255, 0.42)",
                        backgroundColor: "rgba(255, 255, 255, 0.04)",
                        x: 5,
                      }
                    : undefined
                }
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 380, damping: 26 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1.15rem",
                  padding: "1.25rem 1.4rem",
                  background: "#131317",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "1rem",
                  textDecoration: "none",
                  transition: "border-color 0.2s ease, background-color 0.2s ease",
                }}
              >
                <span
                  style={{
                    color: "#F5F5F7",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {ch.icon}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div
                    className="font-condensed"
                    style={{
                      color: "rgba(245, 245, 247, 0.6)",
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                    }}
                  >
                    {ch.label}
                  </div>
                  <div
                    style={{
                      color: "#F5F5F7",
                      fontSize: "0.94rem",
                      fontWeight: 700,
                      marginTop: 2,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {ch.value}
                  </div>
                </div>
              </motion.a>
            ))}

            {/* Divider + Location & Timezone */}
            <div
              style={{
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                marginTop: "0.75rem",
                paddingTop: "1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.4rem",
              }}
            >
              <div
                className="font-condensed"
                style={{
                  color: "rgba(245, 245, 247, 0.62)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                LOCATION: JAKARTA, INDONESIA
              </div>
              <div
                className="font-condensed"
                style={{
                  color: "rgba(245, 245, 247, 0.62)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                TIME ZONE: UTC+7 (GMT+7)
              </div>
            </div>
          </motion.div>

          {/* Right Column: Aura-Bordered Message Form */}
          <div style={{ position: "relative" }}>
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: "-8px",
                borderRadius: "1.85rem",
                background:
                  "linear-gradient(135deg, rgba(99,102,241,0.22) 0%, rgba(255,255,255,0.06) 100%)",
                filter: "blur(26px)",
                opacity: 0.45,
                pointerEvents: "none",
              }}
            />

            <motion.div
              data-snow
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "relative",
                padding: "1px",
                borderRadius: "1.5rem",
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.08), rgba(165,180,252,0.18))",
              }}
            >
              <div
                className="contact-form-card"
                style={{
                  background: "#131317",
                  borderRadius: "calc(1.5rem - 1.5px)",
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
                      color: "rgba(245, 245, 247, 0.62)",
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
                      border: "1px solid rgba(203, 239, 108, 0.32)",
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
                      data-snow
                      disabled={isSending}
                      whileHover={canHover && !isSending ? { scale: 1.015, boxShadow: "0 0 24px rgba(203, 239, 108, 0.38)" } : undefined}
                      whileTap={!isSending ? { scale: 0.985 } : {}}
                      style={{
                        background: isSending ? "rgba(203, 239, 108, 0.45)" : "#CBEF6C",
                        color: "#0F0F12",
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
                      <span>{isSending ? "Sending message..." : "Send Message"}</span>
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
