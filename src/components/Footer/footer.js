import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";
import logo from "../../assets/LogoAsad-small.png";

const PAGES = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/activities", label: "Activities" },
  { to: "/contact", label: "Contact" },
];

const ACTIVITIES = [
  { to: "/activities/events", label: "Events" },
  { to: "/activities/running", label: "Running" },
  { to: "/activities/certificates", label: "Certificates" },
  { to: "/activities/photography", label: "Photography" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link to="/" className="footer-brand">
            <img src={logo} alt="" className="footer-logo" />
            <span>Mohammed Asaduzzaman Asad</span>
          </Link>
          <p className="footer-text">
            Game developer and software engineer. Unity games, websites,
            marathons and photos.
          </p>
        </div>

        <div>
          <h2 className="footer-title">Pages</h2>
          <ul className="footer-list">
            {PAGES.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Activities</h2>
          <ul className="footer-list">
            {ACTIVITIES.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Find me</h2>
          <ul className="footer-list">
            <li>
              <a
                href="https://www.linkedin.com/in/mohammed-asaduzzaman-asad-ab25a11b3"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/maza21asad"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a href="mailto:maza21asad@gmail.com">maza21asad@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} Mohammed Asaduzzaman Asad. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
