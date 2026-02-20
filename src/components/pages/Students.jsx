import { useState, useEffect } from "react";

function Students() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data.slice(0, 6));
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p className="loading-text">Loading students...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px 0" }}>
      <div style={{ textAlign: "center", marginBottom: "12px" }}>
        <h2>Students</h2>
        <p style={{ color: "var(--text-muted)", marginTop: "8px", fontSize: "15px" }}>
          {users.length} students fetched
        </p>
      </div>

      <div className="card-container">
        {users.map((user, index) => {
          const initials = user.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
          return (
            <div
              className="card animate-fade-up"
              key={user.id}
              style={{ animationDelay: `${index * 0.07}s` }}
            >
              <div className="card-avatar">{initials}</div>
              <h3>{user.name}</h3>
              <div className="card-info-row">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>{user.email}</span>
              </div>
              <div className="card-info-row">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .82h3a2 2 0 012 1.72c.13.96.36 1.9.71 2.81a2 2 0 01-.45 2.11L6.09 8.64a16 16 0 006.27 6.27l1.18-1.17a2 2 0 012.11-.45c.91.35 1.85.58 2.81.71A2 2 0 0122 16.92z" />
                </svg>
                <span>{user.phone.split(" ")[0]}</span>
              </div>
              <span className="card-badge">🌐 {user.website}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Students;