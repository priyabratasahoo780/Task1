import { useState } from "react";

function Counter() {
  const [value, setValue] = useState(0);

  const isPositive = value > 0;

  return (
    <div className="container">
      <div className="counter-card animate-fade-up">
        <div>
          <h2 style={{ marginBottom: "4px" }}>Counter</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", textAlign: "center" }}>
            Click the buttons to change the count
          </p>
        </div>

        <div className={`counter-value ${isPositive ? "positive" : "zero"}`}>
          {value}
        </div>

        <div className="counter-buttons">
          <button
            className="btn-increment"
            onClick={() => setValue(value + 1)}
          >
            Increment
          </button>
          <button
            className="btn-decrement"
            onClick={() => { if (value > 0) setValue(value - 1); }}
          >
            Decrement
          </button>
          <button
            className="btn-reset"
            onClick={() => setValue(0)}
          >
            ↺ Reset
          </button>
        </div>

        {/* Status bar */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 18px",
          background: "rgba(255,255,255,0.03)",
          borderRadius: "var(--radius-sm)",
          border: "1px solid var(--border)",
          fontSize: "13px",
          color: "var(--text-muted)"
        }}>
          <span style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: isPositive ? "var(--green)" : "var(--text-muted)",
            boxShadow: isPositive ? "0 0 8px var(--green)" : "none",
            transition: "0.3s"
          }} />
          {value === 0
            ? "Counter is at zero"
            : `Count is ${value > 0 ? "positive" : "negative"} — ${Math.abs(value)} step${value !== 1 ? "s" : ""} from zero`}
        </div>
      </div>
    </div>
  );
}

export default Counter;