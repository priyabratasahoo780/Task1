import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

/* Gradient palette — same as Students.jsx */
const avatarColors = [
  "linear-gradient(135deg,#3b82f6,#8b5cf6)",
  "linear-gradient(135deg,#06b6d4,#3b82f6)",
  "linear-gradient(135deg,#8b5cf6,#ec4899)",
  "linear-gradient(135deg,#22c55e,#16a34a)",
  "linear-gradient(135deg,#f59e0b,#ef4444)",
  "linear-gradient(135deg,#ec4899,#8b5cf6)",
  "linear-gradient(135deg,#14b8a6,#3b82f6)",
  "linear-gradient(135deg,#f97316,#ef4444)",
  "linear-gradient(135deg,#a855f7,#6366f1)",
  "linear-gradient(135deg,#10b981,#06b6d4)",
];

const getInitials = (name = "") =>
  name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

function InfoRow({ icon, label, value }) {
  if (!value) return null;
  return (
    <div style={{
      display: "flex", gap: "16px", alignItems: "flex-start",
      padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.06)"
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
        background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 16
      }}>{icon}</div>
      <div>
        <p style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{label}</p>
        <p style={{ fontSize: 15, color: "var(--text-primary)", fontWeight: 500 }}>{value}</p>
      </div>
    </div>
  );
}

function StudentDetail() {
  const { type, id } = useParams();   // type = "api" | "local"
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [colorIdx, setColorIdx] = useState(0);

  useEffect(() => {
    if (type === "local") {
      const all = JSON.parse(localStorage.getItem("students")) || [];
      const found = all.find(s => String(s.id) === id);
      if (found) { setStudent({ ...found, _type: "local" }); setColorIdx(parseInt(id) % avatarColors.length); }
      setLoading(false);
    } else {
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(r => r.json())
        .then(data => { setStudent({ ...data, _type: "api" }); setColorIdx(parseInt(id) % avatarColors.length); })
        .catch(() => setStudent(null))
        .finally(() => setLoading(false));
    }
  }, [type, id]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-screen"><div className="spinner" /></div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>Student not found</h3>
          <p>This student may have been removed or the link is invalid.</p>
          <Link to="/students" className="btn btn-secondary" style={{ marginTop: 8 }}>← Back to Students</Link>
        </div>
      </div>
    );
  }

  const isLocal = student._type === "local";
  const fullName = student.name;

  return (
    <div className="page-container animate-in" style={{ maxWidth: 800 }}>
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 10, padding: "8px 16px", color: "var(--text-secondary)",
          fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500,
          cursor: "pointer", marginBottom: 32, transition: "all 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.09)"; e.currentTarget.style.color = "var(--text-primary)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
        </svg>
        Back to Students
      </button>

      {/* Hero Banner */}
      <div style={{
        position: "relative", borderRadius: 24, overflow: "hidden",
        background: "rgba(13,19,32,0.92)", border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)", marginBottom: 24,
        boxShadow: "0 24px 60px rgba(0,0,0,0.4)"
      }}>
        {/* Gradient header band */}
        <div style={{
          height: 120,
          background: avatarColors[colorIdx],
          opacity: 0.35,
        }} />

        {/* Avatar overlapping the band */}
        <div style={{ padding: "0 36px 36px" }}>
          <div style={{
            width: 88, height: 88, borderRadius: 22, marginTop: -44,
            background: avatarColors[colorIdx],
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, fontWeight: 800, color: "white",
            border: "4px solid rgba(13,19,32,1)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            fontFamily: "var(--font-display)",
          }}>
            {getInitials(fullName)}
          </div>

          <div style={{ marginTop: 16, display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h2 style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 6 }}>{fullName}</h2>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {isLocal
                  ? <span className="badge badge-green">✓ Enrolled</span>
                  : <span className="badge badge-blue">@{student.username}</span>}
                {isLocal
                  ? student.course && <span className="badge badge-purple">{student.course}</span>
                  : student.company?.name && <span className="badge badge-purple">{student.company.name}</span>}
                {isLocal && student.gender && (
                  <span className="badge badge-yellow">
                    {student.gender === "Male" ? "♂" : student.gender === "Female" ? "♀" : "⚬"} {student.gender}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 20,
      }}>
        {/* Contact */}
        <div style={{
          background: "rgba(13,19,32,0.92)", border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 20, padding: "24px 28px",
          backdropFilter: "blur(12px)",
        }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Contact</p>
          <InfoRow icon="✉️" label="Email" value={student.email} />
          <InfoRow icon="📞" label="Phone" value={isLocal ? student.phone : student.phone?.split(" ")[0]} />
          {!isLocal && <InfoRow icon="🌐" label="Website" value={student.website} />}
        </div>

        {/* Details */}
        <div style={{
          background: "rgba(13,19,32,0.92)", border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 20, padding: "24px 28px",
          backdropFilter: "blur(12px)",
        }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Details</p>
          {isLocal ? (
            <>
              <InfoRow icon="📚" label="Course" value={student.course || "Not specified"} />
              <InfoRow icon="⚧" label="Gender" value={student.gender} />
              <InfoRow icon="🆔" label="Student ID" value={`#${String(student.id).slice(-6)}`} />
            </>
          ) : (
            <>
              <InfoRow icon="🏢" label="Company" value={student.company?.name} />
              <InfoRow icon="💼" label="Role" value={student.company?.catchPhrase} />
              <InfoRow icon="📍" label="City" value={student.address?.city} />
            </>
          )}
        </div>
      </div>

      {/* Bottom actions */}
      <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
        <Link to="/students" className="btn btn-secondary">← All Students</Link>
        <Link to="/add" className="btn btn-primary">＋ Add Another</Link>
      </div>
    </div>
  );
}

export default StudentDetail;
