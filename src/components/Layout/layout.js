import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../NavBar/navbar";
import Footer from "../Footer/footer";
import "./layout.css";

// Every new page starts at the top.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const TITLES = {
  "/": "Asad | Game developer and software engineer",
  "/about": "About | Asad",
  "/projects": "Projects | Asad",
  "/activities": "Activities | Asad",
  "/activities/events": "Events | Asad",
  "/activities/running": "Running | Asad",
  "/activities/certificates": "Certificates | Asad",
  "/activities/photography": "Photography | Asad",
  "/contact": "Contact | Asad",
};

// Each page gets its own browser tab title.
function PageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    document.title = TITLES[clean] || "Page not found | Asad";
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="layout">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <PageTitle />
      <Navbar />
      <main id="main" className="layout-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
