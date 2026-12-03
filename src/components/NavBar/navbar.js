import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./navbar.css";
import logo from "../../assets/LogoAsad-small.png";
import useTheme from "../../hooks/useTheme";

const ACTIVITIES = [
  { to: "/activities/events", label: "Events" },
  { to: "/activities/running", label: "Running" },
  { to: "/activities/certificates", label: "Certificates" },
  { to: "/activities/photography", label: "Photography" },
];

const linkClass = ({ isActive }) => "nav-link" + (isActive ? " is-active" : "");

const Navbar = () => {
  const [theme, toggleTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const subRef = useRef(null);
  const { pathname } = useLocation();

  // Close the menus whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
    setSubOpen(false);
  }, [pathname]);

  // Close the dropdown on an outside click, and everything on Escape.
  useEffect(() => {
    const onMouseDown = (e) => {
      if (subRef.current && !subRef.current.contains(e.target)) {
        setSubOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSubOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const activitiesActive = pathname.startsWith("/activities");

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="Asad, home">
          <img src={logo} alt="" className="brand-logo" />
          <span className="brand-name">Asad</span>
        </Link>

        <nav
          className={"nav-menu" + (menuOpen ? " open" : "")}
          id="primary-nav"
          aria-label="Main"
        >
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className={linkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={linkClass}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/projects" className={linkClass}>
                Projects
              </NavLink>
            </li>
            <li className={"has-sub" + (subOpen ? " open" : "")} ref={subRef}>
              <button
                type="button"
                className={
                  "nav-link sub-btn" + (activitiesActive ? " is-active" : "")
                }
                aria-expanded={subOpen}
                aria-haspopup="true"
                onClick={() => setSubOpen(!subOpen)}
              >
                Activities
                <span className="caret" aria-hidden="true" />
              </button>
              <ul className="submenu">
                <li>
                  <NavLink to="/activities" end className={linkClass}>
                    All activities
                  </NavLink>
                </li>
                {ACTIVITIES.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} className={linkClass}>
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <NavLink to="/contact" className={linkClass}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="nav-tools">
          <Link to="/contact" className="nav-cta">
            Get in touch
          </Link>
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
          >
            {theme === "dark" ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="icon-btn burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
