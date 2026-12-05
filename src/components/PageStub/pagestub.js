import React from "react";
import "./pagestub.css";

// A simple page frame used until each page gets its real content.
function PageStub({ eyebrow, title, note, children }) {
  return (
    <section className="stub">
      <span className="stub-eyebrow">{eyebrow}</span>
      <h1 className="stub-title">{title}</h1>
      {note && <p className="stub-note">{note}</p>}
      {children}
    </section>
  );
}

export default PageStub;
