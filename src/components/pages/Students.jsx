import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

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

function Students() {
  const [apiStudents, setApiStudents]     = useState([]);
  const [localStudents, setLocalStudents] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [search, setSearch]     = useState("");
  const [tab, setTab]           = useState("all"); // "all" | "api" | "local"
  const navigate = useNavigate();

  /* Re-read localStorage every time the page mounts so newly added students appear */
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("students")) || [];
    setLocalStudents(stored);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(r => { if (!r.ok) throw new Error("Network error"); return r.json(); })
      .then(data => { setApiStudents(data); setLoading(false); })
      .catch(() => { setError("Could not load remote students."); setLoading(false); });
  }, []);

  /* Combine — local first so freshly added ones appear at the top */
  const localNorm = localStudents.map((s, i) => ({
    _key: `local-${s.id}`,
    _type: "local",
    _idx: i,
    id: s.id,
    name: s.name,
    email: s.email,
    phone: s.phone,
    sub: s.course || s.gender || "Enrolled",
    badge: s.course ? s.course.split(" ")[0] : "Enrolled",
    badgeClass: "badge-green",
    extra: s.gender ? `${s.gender === "Male" ? "♂" : s.gender === "Female" ? "♀" : "⚬"} ${s.gender}` : null,
  }));

  const apiNorm = apiStudents.map((s, i) => ({
    _key: `api-${s.id}`,
    _type: "api",
    _idx: i + localStudents.length,
    id: s.id,
    name: s.name,
    email: s.email,
    phone: s.phone?.split(" ")[0],
    sub: s.website,
    badge: s.company?.name?.split(" ")[0],
    badgeClass: "badge-purple",
    extra: s.address?.city ? `📍 ${s.address.city}` : null,
  }));

  const allStudents = [...localNorm, ...apiNorm];

  const visible = allStudents
    .filter(u => tab === "all" || u._type === tab)
    .filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    );

  const counts = { all: allStudents.length, local: localNorm.length, api: apiNorm.length };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-screen">
          <div className="spinner" />
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Loading students…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-in">
      {/* Header row */}
      <div className="section-header">
        <div>
          <p className="section-eyebrow">Directory</p>
          <h2>All Students</h2>
          <p style={{ marginTop: 6, fontSize: 14 }}>
            {visible.length} shown · {counts.local} enrolled by you · {counts.api} from directory
          </p>
        </div>
        <div className="search-bar">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" }}>
        {[
          { key: "all",   label: `All (${counts.all})` },
          { key: "local", label: `⭐ Added by me (${counts.local})` },
          { key: "api",   label: `🌐 Directory (${counts.api})` },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: "8px 18px", borderRadius: 999, fontSize: 13, fontWeight: 600,
            fontFamily: "var(--font-body)", cursor: "pointer", transition: "all 0.18s",
            background: tab === t.key ? "var(--accent)" : "rgba(255,255,255,0.05)",
            color: tab === t.key ? "white" : "var(--text-muted)",
            border: tab === t.key ? "1px solid transparent" : "1px solid rgba(255,255,255,0.08)",
            boxShadow: tab === t.key ? "0 4px 16px rgba(59,130,246,0.3)" : "none",
          }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Error banner (non-blocking) */}
      {error && (
        <div className="alert alert-error" style={{ marginBottom: 20 }}>
          ⚠️ {error} Showing locally added students only.
        </div>
      )}

      {/* Empty state */}
      {visible.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">{tab === "local" ? "📋" : "🔍"}</div>
          <h3>{tab === "local" ? "No students added yet" : "No results found"}</h3>
          <p>{tab === "local" ? "Use the Add Student page to enroll your first student." : "Try adjusting your search."}</p>
          {tab === "local" && <Link to="/add" className="btn btn-primary" style={{ marginTop: 8 }}>＋ Add Student</Link>}
        </div>
      ) : (
        <div className="grid-3">
          {visible.map((user) => (
            <div
              key={user._key}
              className="card student-card animate-up"
              style={{
                cursor: "pointer",
                animationDelay: `${user._idx * 0.04}s`,
                outline: "2px solid transparent",
                transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
              }}
              onClick={() => navigate(`/students/${user._type}/${user.id}`)}
              onMouseEnter={e => { e.currentTarget.style.outline = "2px solid rgba(59,130,246,0.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.outline = "2px solid transparent"; }}
              title={`View ${user.name}'s profile`}
            >
              {/* Local badge */}
              {user._type === "local" && (
                <div style={{
                  position: "absolute", top: 14, right: 14,
                  background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: 999, padding: "3px 10px",
                  fontSize: 11, fontWeight: 600, color: "#4ade80",
                }}>
                  ✓ You added
                </div>
              )}

              {/* Avatar + name */}
              <div className="student-card-header">
                <div
                  className="avatar avatar-lg"
                  style={{ background: avatarColors[user._idx % avatarColors.length] }}
                >
                  {getInitials(user.name)}
                </div>
                <div style={{ overflow: "hidden" }}>
                  <h3 style={{ fontSize: 15, marginBottom: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {user.name}
                  </h3>
                  {user.badge && <span className={`badge ${user.badgeClass}`}>{user.badge}</span>}
                </div>
              </div>

              <hr className="divider" />

              {/* Info rows */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div className="student-info-row">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span>{user.email}</span>
                </div>
                <div className="student-info-row">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .82h3a2 2 0 012 1.72c.13.96.36 1.9.71 2.81a2 2 0 01-.45 2.11L6.09 8.64a16 16 0 006.27 6.27l1.18-1.17a2 2 0 012.11-.45c.91.35 1.85.58 2.81.71A2 2 0 0122 16.92z" />
                  </svg>
                  <span>{user.phone}</span>
                </div>
                {user.extra && (
                  <div className="student-info-row">
                    <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{user.extra}</span>
                  </div>
                )}
              </div>

              {/* Footer tap hint */}
              <div className="student-card-footer">
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  {user._type === "local" ? "👤 Local student" : "🌐 API student"}
                </span>
                <span style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600 }}>
                  View profile →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ textAlign: "center", marginTop: 48 }}>
        <Link to="/add" className="btn btn-primary">＋ Add New Student</Link>
      </div>
    </div>
  );
}

export default Students;