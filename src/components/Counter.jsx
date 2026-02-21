import { useState, useCallback } from "react";

/* ── tiny inline styles so the counter never depends on .card's ::before overlay ── */
const S = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "calc(64px + 48px)",
    paddingBottom: "80px",
    paddingLeft: "16px",
    paddingRight: "16px",
    background: "transparent",
  },
  eyebrow: {
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "var(--accent)",
    marginBottom: "6px",
  },
  card: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0",
    background: "rgba(13,19,32,0.92)",
    border: "1px solid rgba(255,255,255,0.09)",
    borderRadius: "28px",
    backdropFilter: "blur(24px)",
    WebkitBackdropFilter: "blur(24px)",
    width: "100%",
    maxWidth: "460px",
    overflow: "hidden",
    boxShadow: "0 32px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04)",
  },
  topGlow: {
    position: "absolute",
    top: 0, left: 0, right: 0,
    height: "1px",
    background: "linear-gradient(90deg, transparent, rgba(99,179,237,0.5), transparent)",
  },
  displaySection: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "44px 40px 36px",
    background: "linear-gradient(180deg, rgba(59,130,246,0.06) 0%, transparent 100%)",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    gap: "12px",
  },
  controlsSection: {
    width: "100%",
    padding: "32px 36px 36px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
};

/* Gradient number colours by sign */
const numGrad = {
  positive: "linear-gradient(135deg, #22d3ee 0%, #3b82f6 50%, #8b5cf6 100%)",
  negative: "linear-gradient(135deg, #f87171 0%, #ef4444 50%, #f97316 100%)",
  zero:     "linear-gradient(135deg, #475569 0%, #64748b 100%)",
};

const glowColor = {
  positive: "rgba(59,130,246,0.25)",
  negative: "rgba(239,68,68,0.25)",
  zero:     "transparent",
};

function Counter() {
  const [value, setValue]     = useState(0);
  const [step, setStep]       = useState(1);
  const [flash, setFlash]     = useState(null); // "up" | "down" | null

  const sign = value > 0 ? "positive" : value < 0 ? "negative" : "zero";

  const trigger = useCallback((dir, amount) => {
    setValue(v => v + amount);
    setFlash(dir);
    setTimeout(() => setFlash(null), 280);
  }, []);

  const increment = () => trigger("up",   +step);
  const decrement = () => trigger("down", -step);
  const reset     = () => { setValue(0); setFlash(null); };

  const handleStep = (e) => {
    const n = parseInt(e.target.value, 10);
    if (!isNaN(n) && n >= 1 && n <= 9999) setStep(n);
  };

  /* status text */
  const abs = Math.abs(value);
  const statusText = value === 0
    ? "Ready — tap + or − to begin"
    : `${abs} unit${abs !== 1 ? "s" : ""} ${value > 0 ? "above" : "below"} zero`;

  return (
    <div style={S.page}>
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: "36px" }}>
        <p style={S.eyebrow}>Interactive Tool</p>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2rem", letterSpacing: "-0.03em" }}>Counter</h2>
        <p style={{ marginTop: "8px", fontSize: "15px", color: "var(--text-muted)" }}>
          Adjust the step size, then tap + or −
        </p>
      </div>

      {/* Main Card */}
      <div style={S.card}>
        {/* Top shine line */}
        <div style={S.topGlow} />

        {/* NUMBER DISPLAY */}
        <div style={S.displaySection}>
          {/* Ambient glow behind number */}
          <div style={{
            position: "absolute",
            width: "200px", height: "200px",
            borderRadius: "50%",
            background: glowColor[sign],
            filter: "blur(60px)",
            transition: "background 0.5s ease",
            pointerEvents: "none",
          }} />

          {/* Number */}
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(80px, 18vw, 120px)",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.05em",
            color: value > 0 ? "#60a5fa" : value < 0 ? "#f87171" : "#64748b",
            textShadow: value > 0
              ? "0 0 40px rgba(59,130,246,0.5), 0 0 80px rgba(59,130,246,0.2)"
              : value < 0
              ? "0 0 40px rgba(239,68,68,0.5),  0 0 80px rgba(239,68,68,0.2)"
              : "none",
            transition: "color 0.4s ease, text-shadow 0.4s ease",
            transform: flash === "up"
              ? "translateY(-6px) scale(1.06)"
              : flash === "down"
              ? "translateY(6px) scale(1.06)"
              : "translateY(0) scale(1)",
            zIndex: 1,
            userSelect: "none",
          }}>
            {value}
          </div>

          {/* Status */}
          <div style={{
            display: "flex", alignItems: "center", gap: "8px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "999px",
            padding: "6px 16px",
            zIndex: 1,
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
              background: value > 0 ? "#22c55e" : value < 0 ? "#ef4444" : "#475569",
              boxShadow: value !== 0 ? `0 0 8px ${value > 0 ? "#22c55e" : "#ef4444"}` : "none",
              transition: "all 0.4s",
            }} />
            <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 500 }}>
              {statusText}
            </span>
          </div>
        </div>

        {/* CONTROLS */}
        <div style={S.controlsSection}>
          {/* Step row */}
          <div style={{
            display: "flex", alignItems: "center", gap: "12px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "12px",
            padding: "12px 16px",
          }}>
            <span style={{ fontSize: "13px", color: "var(--text-muted)", fontWeight: 500, flexShrink: 0 }}>
              Step size
            </span>
            <input
              type="number"
              min="1"
              max="9999"
              value={step}
              onChange={handleStep}
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                padding: "8px 12px",
                color: "var(--text-primary)",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "16px",
                textAlign: "center",
                outline: "none",
                minWidth: 0,
              }}
            />
          </div>

          {/* INC / DEC buttons */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <button
              onClick={increment}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: "8px",
                padding: "16px 20px",
                background: "linear-gradient(135deg, #16a34a, #15803d)",
                border: "none",
                borderRadius: "14px",
                color: "white",
                fontFamily: "var(--font-display)",
                fontSize: "16px",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 6px 24px rgba(34,197,94,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                transition: "transform 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 32px rgba(34,197,94,0.4), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(34,197,94,0.3), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
              onMouseDown={e => { e.currentTarget.style.transform = "scale(0.97)"; }}
              onMouseUp={e => { e.currentTarget.style.transform = "translateY(-2px)"; }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              +{step}
            </button>

            <button
              onClick={decrement}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: "8px",
                padding: "16px 20px",
                background: "linear-gradient(135deg, #dc2626, #b91c1c)",
                border: "none",
                borderRadius: "14px",
                color: "white",
                fontFamily: "var(--font-display)",
                fontSize: "16px",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 6px 24px rgba(239,68,68,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                transition: "transform 0.15s, box-shadow 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 32px rgba(239,68,68,0.4), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(239,68,68,0.3), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
              onMouseDown={e => { e.currentTarget.style.transform = "scale(0.97)"; }}
              onMouseUp={e => { e.currentTarget.style.transform = "translateY(-2px)"; }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              −{step}
            </button>
          </div>

          {/* Reset */}
          <button
            onClick={reset}
            disabled={value === 0}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: "8px",
              padding: "12px 20px",
              background: value === 0 ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: "12px",
              color: value === 0 ? "var(--text-faint)" : "var(--text-secondary)",
              fontFamily: "var(--font-body)",
              fontSize: "14px",
              fontWeight: 600,
              cursor: value === 0 ? "not-allowed" : "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { if (value !== 0) { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--text-primary)"; }}}
            onMouseLeave={e => { e.currentTarget.style.background = value === 0 ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.06)"; e.currentTarget.style.color = value === 0 ? "var(--text-faint)" : "var(--text-secondary)"; }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="1 4 1 10 7 10" />
              <path d="M3.51 15a9 9 0 1 0 .49-3" />
            </svg>
            Reset to Zero
          </button>
        </div>
      </div>

      {/* Quick Adjust Badges */}
      <div style={{ marginTop: "28px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
        <span style={{ fontSize: "11px", color: "var(--text-faint)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Quick Adjust
        </span>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
          {[-10, -5, -1, +1, +5, +10].map(n => {
            const pos = n > 0;
            return (
              <button
                key={n}
                onClick={() => trigger(n > 0 ? "up" : "down", n)}
                style={{
                  padding: "7px 14px",
                  borderRadius: "999px",
                  border: `1px solid ${pos ? "rgba(34,197,94,0.25)" : "rgba(239,68,68,0.25)"}`,
                  background: pos ? "rgba(34,197,94,0.08)" : "rgba(239,68,68,0.08)",
                  color: pos ? "#4ade80" : "#f87171",
                  fontSize: "13px",
                  fontWeight: 600,
                  fontFamily: "var(--font-body)",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = pos ? "rgba(34,197,94,0.18)" : "rgba(239,68,68,0.18)";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = pos ? "rgba(34,197,94,0.08)" : "rgba(239,68,68,0.08)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {n > 0 ? "+" : ""}{n}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Counter;