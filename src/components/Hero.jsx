import React, { useRef, useEffect, useState } from "react";

function HeroSphere() {
  const [angle, setAngle] = useState(0);
  const rafRef = useRef();

  useEffect(() => {
    let a = 0;
    const loop = () => {
      a += 0.004;
      setAngle(a);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const cx = 260,
    cy = 260,
    r = 175;
  const r1x = 215,
    r1y = 52,
    rot1 = -0.42;
  const dotX =
    cx +
    r1x * Math.cos(angle) * Math.cos(rot1) -
    r1y * Math.sin(angle) * Math.sin(rot1);
  const dotY =
    cy +
    r1x * Math.cos(angle) * Math.sin(rot1) +
    r1y * Math.sin(angle) * Math.cos(rot1);
  const r2x = 235,
    r2y = 58,
    rot2 = 0.9,
    a2 = -angle * 0.7 + 1.2;
  const dot2X =
    cx +
    r2x * Math.cos(a2) * Math.cos(rot2) -
    r2y * Math.sin(a2) * Math.sin(rot2);
  const dot2Y =
    cy +
    r2x * Math.cos(a2) * Math.sin(rot2) +
    r2y * Math.sin(a2) * Math.cos(rot2);

  return (
    <svg
      viewBox="0 0 520 520"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        overflow: "visible",
        animation: "float-bob 6s ease-in-out infinite",
        filter: "drop-shadow(0 0 40px rgba(0,144,255,0.12))",
      }}
    >
      <defs>
        <radialGradient id="sg" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#062030" />
          <stop offset="100%" stopColor="#020b12" />
        </radialGradient>
        <radialGradient id="ig" cx="35%" cy="30%" r="60%">
          <stop offset="0%" stopColor="rgba(0,255,231,0.18)" />
          <stop offset="100%" stopColor="rgba(0,255,231,0)" />
        </radialGradient>
        <filter id="gf">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="gs">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="sc">
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
        <linearGradient id="r1g" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(0,255,231,0)" />
          <stop offset="35%" stopColor="rgba(0,255,231,0.85)" />
          <stop offset="65%" stopColor="rgba(0,144,255,0.85)" />
          <stop offset="100%" stopColor="rgba(0,144,255,0)" />
        </linearGradient>
        <linearGradient id="r2g" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,62,108,0)" />
          <stop offset="50%" stopColor="rgba(255,62,108,0.65)" />
          <stop offset="100%" stopColor="rgba(255,62,108,0)" />
        </linearGradient>
      </defs>

      <circle
        cx={cx}
        cy={cy}
        r={207}
        fill="none"
        stroke="rgba(0,255,231,0.03)"
        strokeWidth={38}
      />
      <circle
        cx={cx}
        cy={cy}
        r={191}
        fill="none"
        stroke="rgba(0,144,255,0.07)"
        strokeWidth={1.5}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="url(#sg)"
        stroke="rgba(0,255,231,0.18)"
        strokeWidth={1.5}
      />
      <circle cx={cx} cy={cy} r={r} fill="url(#ig)" />

      {/* Grid inside sphere */}
      <g clipPath="url(#sc)" opacity={0.22}>
        {[0, -40, -80, -120, 40, 80, 120].map((off, i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={cy + off}
            rx={Math.sqrt(r * r - off * off)}
            ry={Math.max(8, Math.abs(off) < 10 ? 28 : 18 - i * 0.5)}
            fill="none"
            stroke="#00ffe7"
            strokeWidth={0.7}
          />
        ))}
        <line
          x1={cx}
          y1={cy - r}
          x2={cx}
          y2={cy + r}
          stroke="#00ffe7"
          strokeWidth={0.6}
        />
        <line
          x1={cx - r}
          y1={cy}
          x2={cx + r}
          y2={cy}
          stroke="#00ffe7"
          strokeWidth={0.6}
        />
        <line
          x1={cx - r * 0.7}
          y1={cy - r * 0.7}
          x2={cx + r * 0.7}
          y2={cy + r * 0.7}
          stroke="#00ffe7"
          strokeWidth={0.5}
        />
        <line
          x1={cx + r * 0.7}
          y1={cy - r * 0.7}
          x2={cx - r * 0.7}
          y2={cy + r * 0.7}
          stroke="#00ffe7"
          strokeWidth={0.5}
        />
      </g>

      <ellipse
        cx={cx}
        cy={cy}
        rx={r1x}
        ry={r1y}
        fill="none"
        stroke="url(#r1g)"
        strokeWidth={2}
        transform={`rotate(-24,${cx},${cy})`}
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={r2x}
        ry={r2y}
        fill="none"
        stroke="url(#r2g)"
        strokeWidth={1.5}
        transform={`rotate(52,${cx},${cy})`}
      />

      <circle
        cx={dotX}
        cy={dotY}
        r={5.5}
        fill="#00ffe7"
        filter="url(#gf)"
        style={{ animation: "glow-pulse 2s ease-in-out infinite" }}
      />
      <circle cx={dot2X} cy={dot2Y} r={4} fill="#ff3e6c" filter="url(#gs)" />

      {/* Lock icon */}
      <g transform="translate(222,217)" filter="url(#gf)">
        <rect
          x={8}
          y={34}
          width={60}
          height={48}
          rx={7}
          fill="rgba(0,255,231,0.1)"
          stroke="#00ffe7"
          strokeWidth={2}
        />
        <path
          d="M20,34 L20,22 Q20,5 38,5 Q56,5 56,22 L56,34"
          fill="none"
          stroke="#00ffe7"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <circle cx={38} cy={56} r={7} fill="#00ffe7" opacity={0.75} />
        <rect
          x={35}
          y={56}
          width={6}
          height={13}
          rx={2}
          fill="#00ffe7"
          opacity={0.75}
        />
      </g>

      {/* Labels */}
      {[
        { x: 62, y: 138, label: "SCAN", color: "0,255,231", dur: "2.5s" },
        { x: 408, y: 170, label: "ENCRYPT", color: "0,144,255", dur: "3.1s" },
        { x: 52, y: 372, label: "DETECT", color: "255,62,108", dur: "2.1s" },
        { x: 404, y: 395, label: "ANALYZE", color: "0,255,231", dur: "3.6s" },
        { x: 155, y: 438, label: "SECURE", color: "168,85,247", dur: "2.8s" },
      ].map(({ x, y, label, color, dur }) => (
        <g key={label}>
          <circle
            cx={x + 4}
            cy={y - 5}
            r={3}
            fill={`rgba(${color},0.8)`}
            style={{ animation: `glow-pulse ${dur} ease-in-out infinite` }}
          />
          <text
            x={x + 12}
            y={y}
            fill={`rgba(${color},0.65)`}
            fontFamily="'Share Tech Mono',monospace"
            fontSize={9}
            letterSpacing="0.15em"
          >
            {label}
          </text>
        </g>
      ))}

      <polygon
        points="490,48 510,83 490,118 450,118 430,83 450,48"
        fill="none"
        stroke="rgba(0,255,231,0.1)"
        strokeWidth={1}
      />
      <polygon
        points="20,400 40,435 20,470 -20,470 -40,435 -20,400"
        fill="none"
        stroke="rgba(0,144,255,0.1)"
        strokeWidth={1}
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 4rem",
        overflow: "hidden",
        position: "relative",
        zIndex: 2,
      }}
    >
      {/* Glow backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 60% 60% at 75% 45%,rgba(0,144,255,0.1) 0%,transparent 70%),radial-gradient(ellipse 45% 45% at 25% 65%,rgba(0,255,231,0.06) 0%,transparent 70%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          maxWidth: 680,
          position: "relative",
          zIndex: 1,
          paddingTop: "5rem",
        }}
      >
        <div
          className="hero-entry"
          style={{
            fontFamily: "'Share Tech Mono',monospace",
            fontSize: "0.73rem",
            color: "#00ffe7",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            marginBottom: "1.2rem",
            display: "flex",
            alignItems: "center",
            gap: "0.9rem",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 40,
              height: 1,
              background: "#00ffe7",
            }}
          />
          Cybersecurity &amp; ML Engineer
        </div>

        <h1
          className="hero-entry"
          style={{
            fontFamily: "'Orbitron',monospace",
            fontWeight: 900,
            fontSize: "clamp(2.8rem,6vw,5.5rem)",
            lineHeight: 1.05,
            color: "#fff",
            marginBottom: "0.3rem",
            letterSpacing: "-0.02em",
          }}
        >
          Aditya
          <br />
          <span
            style={{
              color: "#00ffe7",
              textShadow: "0 0 40px rgba(0,255,231,0.35)",
            }}
          >
            Parasher
          </span>
        </h1>

        <div
          className="hero-entry"
          style={{
            fontFamily: "'Orbitron',monospace",
            fontSize: "clamp(0.8rem,1.8vw,1.15rem)",
            color: "#0090ff",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            marginBottom: "1.6rem",
            fontWeight: 400,
          }}
        >
          Ethical Hacker · Security Researcher
        </div>

        <p
          className="hero-entry"
          style={{
            fontSize: "1.04rem",
            lineHeight: 1.78,
            color: "#4a7a96",
            maxWidth: 500,
            marginBottom: "2.4rem",
            fontWeight: 300,
          }}
        >
          B.Tech CSE student at LPU specializing in penetration testing, ethical
          hacking, and ML security. Building tools that protect systems and
          detect threats in the real world.
        </p>

        <div
          className="hero-entry"
          style={{
            display: "flex",
            gap: "1.2rem",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn btn-primary"
            data-hover="true"
          >
            <span>View Projects</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn btn-secondary"
            data-hover="true"
          >
            Contact Me
          </a>
          <a
            href="/CV_Aditya_Parasher.pdf"
            download="CV_Aditya_Parasher.pdf"
            data-hover="true"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.55rem",
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: "0.75rem",
              color: "#00ffe7",
              textDecoration: "none",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: "none",
              padding: "0.65rem 1.3rem",
              border: "1px solid rgba(0,255,231,0.35)",
              borderRadius: "4px",
              background: "rgba(0,255,231,0.04)",
              boxShadow: "0 0 16px rgba(0,255,231,0.12)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(0,255,231,0.1)";
              e.currentTarget.style.borderColor = "#00ffe7";
              e.currentTarget.style.boxShadow = "0 0 24px rgba(0,255,231,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(0,255,231,0.04)";
              e.currentTarget.style.borderColor = "rgba(0,255,231,0.35)";
              e.currentTarget.style.boxShadow = "0 0 16px rgba(0,255,231,0.12)";
            }}
          >
            <svg
              width="13"
              height="15"
              viewBox="0 0 13 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.5 1v9M3 7l3.5 3.5L10 7M1 13h11"
                stroke="#00ffe7"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Download CV
          </a>
        </div>

        {/* Metrics */}
        <div
          className="hero-entry"
          style={{
            display: "flex",
            gap: "2.5rem",
            marginTop: "3.5rem",
            borderTop: "1px solid rgba(0,255,231,0.1)",
            paddingTop: "2rem",
          }}
        >
          {[
            { val: "99.96%", label: "Model Accuracy" },
            { val: "76%", label: "Perf Gain" },
            { val: "85-90%", label: "Android Coverage" },
          ].map(({ val, label }) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: "'Orbitron',monospace",
                  fontSize: "1.8rem",
                  color: "#00ffe7",
                  fontWeight: 700,
                  textShadow: "0 0 20px rgba(0,255,231,0.3)",
                }}
              >
                {val}
              </div>
              <div
                style={{
                  fontFamily: "'Share Tech Mono',monospace",
                  fontSize: "0.66rem",
                  color: "#4a7a96",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginTop: "0.2rem",
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sphere */}
      <div
        style={{
          position: "absolute",
          right: "-30px",
          top: "50%",
          transform: "translateY(-50%)",
          width: 520,
          height: 520,
        }}
      >
        <HeroSphere />
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "4rem",
          display: "flex",
          alignItems: "center",
          gap: "0.8rem",
          fontFamily: "'Share Tech Mono',monospace",
          fontSize: "0.65rem",
          color: "#2a4a60",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
      >
        <div
          style={{
            width: 1,
            height: 40,
            background: "linear-gradient(180deg,transparent,#2a4a60)",
          }}
        />
        Scroll
      </div>
    </section>
  );
}
