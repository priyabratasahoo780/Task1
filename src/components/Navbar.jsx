import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div style={{
        position: "absolute",
        left: "24px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 700,
        fontSize: "17px",
        color: "#f1f5f9",
        letterSpacing: "-0.01em"
      }}>
        <div style={{
          width: "30px",
          height: "30px",
          borderRadius: "8px",
          background: "linear-gradient(135deg, #63b3ed, #38bdf8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "15px"
        }}>
          🎓
        </div>
        EduPortal
      </div>

      {/* Nav Links */}
      <div style={{ display: "flex", gap: "4px" }}>
        <NavLink to="/" end className={({ isActive }) => "navlink" + (isActive ? " active" : "")}>
          Home
        </NavLink>
        <NavLink to="/students" className={({ isActive }) => "navlink" + (isActive ? " active" : "")}>
          Students
        </NavLink>
        <NavLink to="/add" className={({ isActive }) => "navlink" + (isActive ? " active" : "")}>
          Add Student
        </NavLink>
        <NavLink to="/counter" className={({ isActive }) => "navlink" + (isActive ? " active" : "")}>
          Counter
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;