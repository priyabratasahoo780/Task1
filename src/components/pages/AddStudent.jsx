import { useState } from "react";
import { Link } from "react-router-dom";

function AddStudent() {
  const [form, setForm]       = useState({ name: "", email: "", phone: "", gender: "", course: "" });
  const [errors, setErrors]  = useState({});
  const [touched, setTouched] = useState({});
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const courses = ["Computer Science", "Mathematics", "Physics", "Engineering", "Business", "Arts & Humanities", "Medicine", "Law"];

  const validate = (data) => {
    const e = {};
    if (!data.name.trim())            e.name   = "Full name is required";
    else if (data.name.trim().length < 2) e.name = "Name must be at least 2 characters";
    if (!data.email.includes("@"))    e.email  = "Enter a valid email address";
    if (!/^\d{10}$/.test(data.phone)) e.phone  = "Phone must be exactly 10 digits";
    if (!data.gender)                 e.gender = "Please select a gender";
    return e;
  };

  const handleChange = (field, value) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    if (touched[field]) {
      const e = validate(updated);
      setErrors(prev => ({ ...prev, [field]: e[field] }));
    }
  };

  const handleBlur = field => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const e = validate(form);
    setErrors(prev => ({ ...prev, [field]: e[field] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(form).map(k => [k, true]));
    setTouched(allTouched);
    const e2 = validate(form);
    setErrors(e2);
    if (Object.keys(e2).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      const student = { ...form, id: Date.now() };
      const existing = JSON.parse(localStorage.getItem("students")) || [];
      localStorage.setItem("students", JSON.stringify([...existing, student]));
      setMessage({ type: "success", text: `✓ ${form.name} enrolled successfully!` });
      setForm({ name: "", email: "", phone: "", gender: "", course: "" });
      setErrors({});
      setTouched({});
      setLoading(false);
    }, 600);
  };

  return (
    <div className="page-container animate-in">
      {/* Page Header */}
      <div className="page-header">
        <p className="section-eyebrow">Enrollment</p>
        <h2>Add New Student</h2>
        <p style={{ marginTop: "8px", fontSize: "15px" }}>
          Fill in the details below to enroll a new student into the system.
        </p>
      </div>

      <div style={{ display: "flex", gap: "40px", alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* Form */}
        <div className="form-wrapper animate-up" style={{ flex: "1 1 400px" }}>
          <form onSubmit={handleSubmit} noValidate>
            {/* Name */}
            <div className="form-group">
              <label className="form-label">Full Name <span>*</span></label>
              <input
                className={`form-input${errors.name && touched.name ? " error" : ""}`}
                type="text"
                placeholder="e.g. Jane Doe"
                value={form.name}
                onChange={e => handleChange("name", e.target.value)}
                onBlur={() => handleBlur("name")}
              />
              {errors.name && touched.name && <p className="form-hint error">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label">Email Address <span>*</span></label>
              <input
                className={`form-input${errors.email && touched.email ? " error" : ""}`}
                type="email"
                placeholder="e.g. jane@example.com"
                value={form.email}
                onChange={e => handleChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
              />
              {errors.email && touched.email && <p className="form-hint error">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label">Phone Number <span>*</span></label>
              <input
                className={`form-input${errors.phone && touched.phone ? " error" : ""}`}
                type="tel"
                placeholder="10-digit number"
                value={form.phone}
                onChange={e => handleChange("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                onBlur={() => handleBlur("phone")}
              />
              {errors.phone && touched.phone
                ? <p className="form-hint error">{errors.phone}</p>
                : <p className="form-hint">{form.phone.length}/10 digits</p>}
            </div>

            {/* Course */}
            <div className="form-group">
              <label className="form-label">Course (optional)</label>
              <select
                className="form-input"
                value={form.course}
                onChange={e => handleChange("course", e.target.value)}
              >
                <option value="">Select a course…</option>
                {courses.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Gender */}
            <div className="form-group">
              <label className="form-label">Gender <span>*</span></label>
              <div className="radio-group">
                {["Male", "Female", "Other"].map(g => (
                  <label
                    key={g}
                    className={`radio-option${form.gender === g ? " selected" : ""}`}
                    onClick={() => handleChange("gender", g)}
                  >
                    <input type="radio" value={g} checked={form.gender === g} readOnly />
                    {g === "Male" ? "♂" : g === "Female" ? "♀" : "⚬"} {g}
                  </label>
                ))}
              </div>
              {errors.gender && touched.gender && <p className="form-hint error">{errors.gender}</p>}
            </div>

            {/* Toast */}
            {message && (
              <div className={`alert alert-${message.type}`}>
                {message.text}
                <button
                  type="button"
                  onClick={() => setMessage(null)}
                  style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "inherit", fontSize: "16px" }}
                >×</button>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: "100%", marginTop: "8px" }}
              disabled={loading}
            >
              {loading
                ? <><div className="spinner spinner-sm" /> Enrolling…</>
                : "Enroll Student"}
            </button>
          </form>
        </div>

        {/* Side Tips */}
        <div style={{ flex: "0 1 260px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="card animate-up" style={{ animationDelay: "0.15s", padding: "24px" }}>
            <h3 style={{ marginBottom: "12px", fontSize: "15px" }}>📋 Tips</h3>
            <ul style={{ paddingLeft: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                "Use the student's legal full name",
                "Email is used for notifications",
                "Phone must be 10 digits, no spaces",
                "Data is saved locally in browser",
              ].map((t, i) => (
                <li key={i} style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: "1.5" }}>{t}</li>
              ))}
            </ul>
          </div>
          <Link to="/students" className="btn btn-secondary" style={{ justifyContent: "center" }}>
            View All Students →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AddStudent;