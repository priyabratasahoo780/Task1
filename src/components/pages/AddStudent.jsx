import { useState } from "react";

function AddStudent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === "") {
      setMessage({ text: "Name is required", type: "error" });
      return;
    }
    if (!email.includes("@")) {
      setMessage({ text: "Please enter a valid email address", type: "error" });
      return;
    }
    if (phone.length !== 10) {
      setMessage({ text: "Phone number must be exactly 10 digits", type: "error" });
      return;
    }

    const student = { name, email, phone, gender };
    const oldData = JSON.parse(localStorage.getItem("students")) || [];
    localStorage.setItem("students", JSON.stringify([...oldData, student]));

    setMessage({ text: "✓ Student added successfully!", type: "success" });
    setName("");
    setEmail("");
    setPhone("");
    setGender("");
  };

  return (
    <div className="container">
      <div style={{ textAlign: "center" }}>
        <h2>Add Student</h2>
        <p style={{ color: "var(--text-muted)", marginTop: "8px", fontSize: "15px" }}>
          Fill in the details below to enroll a new student
        </p>
      </div>

      <div className="form-wrapper">
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label" htmlFor="student-name">Full Name</label>
            <input
              id="student-name"
              type="text"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="student-email">Email Address</label>
            <input
              id="student-email"
              type="email"
              placeholder="e.g. john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="student-phone">Phone Number</label>
            <input
              id="student-phone"
              type="tel"
              placeholder="10-digit number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label className="form-label">Gender</label>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  value="Male"
                  checked={gender === "Male"}
                  onChange={(e) => setGender(e.target.value)}
                />
                ♂ Male
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  value="Female"
                  checked={gender === "Female"}
                  onChange={(e) => setGender(e.target.value)}
                />
                ♀ Female
              </label>
            </div>
          </div>

          {message.text && (
            <div className={`alert alert-${message.type}`}>
              {message.text}
            </div>
          )}

          <button type="submit" style={{ marginTop: "6px" }}>
            Enroll Student
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;