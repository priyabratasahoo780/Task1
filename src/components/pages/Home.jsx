import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: "👥",
    color: "rgba(59,130,246,0.15)",
    title: "Manage Students",
    desc: "Add, view, and organise student records with ease in real-time.",
  },
  {
    icon: "📊",
    color: "rgba(139,92,246,0.15)",
    title: "Track Progress",
    desc: "Use the interactive counter to monitor milestones and metrics.",
  },
  {
    icon: "💾",
    color: "rgba(34,197,94,0.15)",
    title: "Persistent Storage",
    desc: "All data is saved to local storage so nothing is ever lost.",
  },
];

function Home() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  return (
    <div className="page-container">
      {/* Hero */}
      <section className="hero-section animate-up">
        <div className="hero-badge">
          <span>🎓</span>
          Student Management System
        </div>

        <h1 className="hero-heading">
          Your <span>Smart Portal</span>
          <br />for Students
        </h1>

        <p className="hero-subtitle">
          Manage student records, track progress, and keep everything
          organised — all in one clean, fast interface.
        </p>

        {/* Live stat */}
        <div className="stat-pill">
          <span className="stat-dot" />
          {students.length === 0
            ? "No students enrolled yet"
            : <><strong style={{ color: "var(--text-primary)" }}>{students.length}</strong>&nbsp;student{students.length !== 1 ? "s" : ""} enrolled</>}
        </div>

        {/* CTA Buttons */}
        <div className="hero-actions">
          <Link to="/add" className="btn btn-primary btn-lg">
            <span>＋</span> Add Student
          </Link>
          <Link to="/students" className="btn btn-secondary btn-lg">
            View All Students →
          </Link>
        </div>
      </section>

      {/* Stats Row */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: "16px",
        marginBottom: "40px"
      }}>
        {[
          { label: "Enrolled", value: students.length, icon: "👥", color: "--accent" },
          { label: "Pages",    value: 4,                icon: "📄", color: "--purple" },
          { label: "Storage",  value: "Local",          icon: "💾", color: "--green" },
        ].map((s, i) => (
          <div key={i} className="card animate-up" style={{ animationDelay: `${i * 0.08}s`, padding: "20px 24px" }}>
            <div style={{ fontSize: "24px", marginBottom: "8px" }}>{s.icon}</div>
            <div style={{
              fontSize: "28px",
              fontWeight: 800,
              fontFamily: "var(--font-display)",
              color: `var(${s.color})`,
              letterSpacing: "-0.03em",
              lineHeight: 1
            }}>
              {s.value}
            </div>
            <div style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Feature Cards */}
      <div>
        <p className="section-eyebrow">Features</p>
        <div className="features-grid">
          {features.map((f, i) => (
            <div
              key={i}
              className="card feature-card animate-up"
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <div className="feature-icon" style={{ background: f.color }}>
                {f.icon}
              </div>
              <div>
                <h3 style={{ marginBottom: "6px" }}>{f.title}</h3>
                <p style={{ fontSize: "14px", lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;