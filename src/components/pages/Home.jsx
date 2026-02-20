import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  return (
    <div className="container">
      <div className="home-hero animate-fade-up">
        <h1>Student Portal</h1>
        <p className="home-subtitle">
          Manage and track your students effortlessly with a modern, streamlined interface.
        </p>

        <div className="home-stat">
          <span className="home-stat-dot" />
          {students.length === 0 ? (
            <span>No students added yet</span>
          ) : (
            <span>
              <strong>{students.length}</strong>&nbsp;student{students.length !== 1 ? "s" : ""} enrolled
            </span>
          )}
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
          <Link to="/add" className="home-action-btn">
            ＋ Add Student
          </Link>
          <Link to="/students" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "13px 28px",
            fontSize: "15px",
            fontWeight: 600,
            fontFamily: "var(--font-body)",
            color: "var(--text-secondary)",
            background: "transparent",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
            cursor: "pointer",
            textDecoration: "none",
            transition: "var(--transition)"
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(99,179,237,0.4)";
              e.currentTarget.style.color = "var(--accent-bright)";
              e.currentTarget.style.background = "var(--accent-dim)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text-secondary)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            View Students →
          </Link>
        </div>
      </div>

      {/* Feature cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "16px",
        width: "100%",
        maxWidth: "700px",
        marginTop: "8px"
      }}>
        {[
          { icon: "👥", title: "Manage Students", desc: "Add & view student records instantly" },
          { icon: "📊", title: "Track Progress", desc: "Monitor with the built-in counter" },
          { icon: "💾", title: "Local Storage", desc: "Data persists between sessions" },
        ].map((f, i) => (
          <div key={i} className="card animate-fade-up" style={{ animationDelay: `${i * 0.1}s`, padding: "24px" }}>
            <div style={{ fontSize: "28px", marginBottom: "12px" }}>{f.icon}</div>
            <h3 style={{ fontSize: "16px", marginBottom: "6px", color: "var(--text-primary)" }}>{f.title}</h3>
            <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;