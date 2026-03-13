import React, { useState } from "react";
import { useTypewriter } from "../hooks/useTypewriter.js";

const TERMINAL_LINES = [
  "root@apsec:~$ whoami",
  "> aditya_parasher",
  "root@apsec:~$ cat skills.txt",
  "> ethical_hacking | ml_security | android_dev",
  "root@apsec:~$ nmap -sV target.local",
  "> 443/tcp  open  ssl/https",
  "> 22/tcp   open  ssh OpenSSH",
  "root@apsec:~$ status",
  "> AVAILABLE_FOR_HIRE :: true ✓",
];

const CONTACT_LINKS = [
  {
    icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
    label: "Email",
    value: "adityaparasher09@gmail.com",
    href: "mailto:adityaparasher09@gmail.com",
  },
  {
    icon: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    label: "LinkedIn",
    value: "Aditya Parasher",
    href: "https://www.linkedin.com/in/aditya-parasher-193653298",
  },
  {
    icon: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4 M9 18c-4.51 2-5-2-7-2",
    label: "GitHub",
    value: "Aditya Parasher",
    href: "https://github.com/BludAdit3220",
  },
  {
    icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 13.9 19.79 19.79 0 0 1 1 5.18 2 2 0 0 1 3 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 10.92a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 18l1 2z",
    label: "Mobile",
    value: "+91 7862801688",
    href: "tel:+917862801688",
  },
];

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [focused, setFocused] = useState(null);

  const set = (f) => (e) => setForm((p) => ({ ...p, [f]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3500);
      return;
    }
    setStatus("sending");
    const subj = encodeURIComponent(
      form.subject || `Portfolio Contact from ${form.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );
    window.open(
      `mailto:adityaparasher09@gmail.com?subject=${subj}&body=${body}`,
      "_blank",
    );
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    }, 600);
  };

  const inp = (field) => ({
    value: form[field],
    onChange: set(field),
    onFocus: () => setFocused(field),
    onBlur: () => setFocused(null),
    style: {
      width: "100%",
      display: "block",
      background:
        focused === field ? "rgba(0,255,231,0.05)" : "rgba(0,255,231,0.02)",
      border: `1px solid ${focused === field ? "rgba(0,255,231,0.45)" : "rgba(0,255,231,0.12)"}`,
      color: "#cde8f5",
      padding: "0.85rem 1.1rem",
      fontFamily: "'Rajdhani',sans-serif",
      fontSize: "0.95rem",
      outline: "none",
      cursor: "none",
      resize: "none",
      transition: "all 0.3s",
      boxShadow: focused === field ? "0 0 20px rgba(0,255,231,0.08)" : "none",
    },
  });

  const label = (text) => (
    <label
      style={{
        fontFamily: "'Share Tech Mono',monospace",
        fontSize: "0.66rem",
        color: "#4a7a96",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        display: "block",
        marginBottom: "0.45rem",
      }}
    >
      {text}
    </label>
  );

  return (
    <div
      style={{
        background: "rgba(0,255,231,0.02)",
        border: "1px solid rgba(0,255,231,0.1)",
        padding: "2.2rem",
        position: "relative",
      }}
    >
      {/* Top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "linear-gradient(90deg,#00ffe7,#0090ff,transparent)",
        }}
      />

      <div
        style={{
          fontFamily: "'Share Tech Mono',monospace",
          fontSize: "0.67rem",
          color: "#00ffe7",
          letterSpacing: "0.2em",
          marginBottom: "1.8rem",
          textTransform: "uppercase",
        }}
      >
        // Send Message
      </div>

      {/* Name + Email */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          marginBottom: "1rem",
        }}
      >
        <div>
          {label("Your Name *")}
          <input type="text" placeholder="John Doe" {...inp("name")} />
        </div>
        <div>
          {label("Email Address *")}
          <input
            type="email"
            placeholder="john@example.com"
            {...inp("email")}
          />
        </div>
      </div>

      {/* Subject */}
      <div style={{ marginBottom: "1rem" }}>
        {label("Subject")}
        <input
          type="text"
          placeholder="Internship Opportunity / Collaboration..."
          {...inp("subject")}
        />
      </div>

      {/* Message */}
      <div style={{ marginBottom: "1.5rem" }}>
        {label("Message *")}
        <textarea
          rows={5}
          placeholder="Hi Aditya, I wanted to reach out about..."
          {...inp("message")}
          style={{ ...inp("message").style, lineHeight: 1.6 }}
        />
      </div>

      {/* Feedback */}
      {status === "error" && (
        <div
          style={{
            marginBottom: "1rem",
            padding: "0.7rem 1rem",
            background: "rgba(255,62,108,0.1)",
            border: "1px solid rgba(255,62,108,0.3)",
            fontFamily: "'Share Tech Mono',monospace",
            fontSize: "0.72rem",
            color: "#ff3e6c",
          }}
        >
          ⚠ Please fill in all required fields (Name, Email, Message)
        </div>
      )}
      {status === "sent" && (
        <div
          style={{
            marginBottom: "1rem",
            padding: "0.7rem 1rem",
            background: "rgba(0,255,231,0.08)",
            border: "1px solid rgba(0,255,231,0.3)",
            fontFamily: "'Share Tech Mono',monospace",
            fontSize: "0.72rem",
            color: "#00ffe7",
          }}
        >
          ✓ Mail client opened — your message is ready to send!
        </div>
      )}

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        data-hover="true"
        style={{
          width: "100%",
          padding: "1rem",
          background:
            status === "sent" ? "rgba(0,255,231,0.12)" : "transparent",
          border: `1.5px solid ${status === "sending" ? "#4a7a96" : "#00ffe7"}`,
          color: status === "sending" ? "#4a7a96" : "#00ffe7",
          fontFamily: "'Share Tech Mono',monospace",
          fontSize: "0.8rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          cursor: "none",
          transition: "all 0.35s",
          outline: "none",
        }}
      >
        {status === "idle" && "Send Message →"}
        {status === "sending" && "Opening mail client..."}
        {status === "sent" && "✓ Message Ready"}
        {status === "error" && "Fill Required Fields"}
      </button>
    </div>
  );
}

export default function Contact() {
  const displayed = useTypewriter(TERMINAL_LINES, 48, 860);

  return (
    <section id="contact" style={{ background: "var(--bg2)" }}>
      <div className="section-inner">
        <div className="reveal" style={{ marginBottom: "3.5rem" }}>
          <div className="section-label">Reach Out</div>
          <h2 className="section-title">Let's Connect</h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: "4rem",
            alignItems: "start",
          }}
        >
          {/* Left */}
          <div className="reveal reveal--left">
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.8,
                color: "#4a7a96",
                marginBottom: "2rem",
              }}
            >
              Open to internships, collaborative security research, and
              challenging projects in cybersecurity and machine learning. Based
              in Phagwara, Punjab — open to remote opportunities worldwide.
            </p>

            {/* Terminal */}
            <div
              style={{
                background: "rgba(0,255,231,0.02)",
                border: "1px solid rgba(0,255,231,0.1)",
                padding: "1.4rem 1.6rem",
                marginBottom: "2rem",
                fontFamily: "'Share Tech Mono',monospace",
                fontSize: "0.72rem",
                minHeight: 200,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 1,
                  background:
                    "linear-gradient(90deg,transparent,rgba(0,255,231,0.4),transparent)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 1,
                  background: "rgba(0,255,231,0.08)",
                  animation: "scan-line 3s linear infinite",
                  pointerEvents: "none",
                }}
              />
              {displayed.map((line, i) => (
                <div
                  key={i}
                  style={{
                    marginBottom: "0.25rem",
                    color: line.startsWith(">")
                      ? "#00ffe7"
                      : line.startsWith("root")
                        ? "#a855f7"
                        : "#cde8f5",
                  }}
                >
                  {line}
                </div>
              ))}
              <span
                style={{ color: "#00ffe7", animation: "blink 1s infinite" }}
              >
                ▋
              </span>
            </div>

            {/* Links */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.8rem",
              }}
            >
              {CONTACT_LINKS.map(({ icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={
                    label !== "Email" && label !== "Mobile"
                      ? "_blank"
                      : undefined
                  }
                  rel="noreferrer"
                  data-hover="true"
                  style={{
                    display: "flex",
                    gap: "1rem",
                    alignItems: "center",
                    padding: "0.85rem 1.2rem",
                    background: "rgba(0,255,231,0.02)",
                    border: "1px solid rgba(0,255,231,0.1)",
                    textDecoration: "none",
                    transition: "all 0.3s",
                    cursor: "none",
                  }}
                >
                  <svg
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#00ffe7"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: 0 }}
                  >
                    <path d={icon} />
                  </svg>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Share Tech Mono',monospace",
                        fontSize: "0.6rem",
                        color: "#4a7a96",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Share Tech Mono',monospace",
                        fontSize: "0.76rem",
                        color: "#cde8f5",
                      }}
                    >
                      {value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal reveal--right">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
