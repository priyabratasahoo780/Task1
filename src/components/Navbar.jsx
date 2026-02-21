import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home", icon: "⊞", end: true },
  { to: "/students", label: "Students", icon: "👥", end: false },
  { to: "/add", label: "Add Student", icon: "＋", end: false },
  { to: "/counter", label: "Counter", icon: "◎", end: false },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        {/* Brand */}
        <Link
          to="/"
          className="navbar-brand"
          onClick={() => setMenuOpen(false)}
        >
          <div className="navbar-logo-icon">🎓</div>
          EduPortal
        </Link>

        {/* Desktop Links */}
        <div className="navbar-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                "navlink" + (isActive ? " active" : "")
              }
            >
              <span style={{ fontSize: "13px" }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Hamburger */}
        <div
          className="navbar-hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          role="button"
        >
          <span
            style={{
              transform: menuOpen
                ? "rotate(45deg) translate(5px, 5px)"
                : "none",
            }}
          />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span
            style={{
              transform: menuOpen
                ? "rotate(-45deg) translate(5px, -5px)"
                : "none",
            }}
          />
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              "mobile-navlink" + (isActive ? " active" : "")
            }
            onClick={() => setMenuOpen(false)}
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>
    </>
  );
}

export default Navbar;
