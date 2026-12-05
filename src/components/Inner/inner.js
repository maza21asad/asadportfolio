import React from "react";
import { Link } from "react-router-dom";
import "./inner.css";
import { Reveal } from "../Home/shared";

export function PageHeader({ eyebrow, title, note, children }) {
  return (
    <header className="in-header">
      <div className="in-wrap">
        <span className="in-eyebrow">{eyebrow}</span>
        <h1 className="in-title">{title}</h1>
        {note && <p className="in-note">{note}</p>}
        {children}
      </div>
    </header>
  );
}

export function Page({ children }) {
  return <div className="in-page">{children}</div>;
}

export function Block({ title, children }) {
  return (
    <section className="in-block">
      <div className="in-wrap">
        {title && <h2 className="in-h2">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function Grid({ cols = 3, children }) {
  return <div className={"in-grid in-grid-" + cols}>{children}</div>;
}

export function Card({ children, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="in-card">{children}</article>
    </Reveal>
  );
}

export function Sample() {
  return <span className="in-badge">Sample entry</span>;
}

export function Empty({ children }) {
  return <p className="in-empty">{children}</p>;
}

export function ExternalLink({ href, children }) {
  return (
    <a className="in-link" href={href} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export function BackLink() {
  return (
    <Link to="/activities" className="in-link">
      <span aria-hidden="true">←</span> All activities
    </Link>
  );
}

// Shows real entries from Sanity, or the sample entries while Sanity is not
// set up. "state" is the result of useSanity().
export function Feed({ state, samples, renderSample, renderItem, emptyText, cols = 3 }) {
  if (state.status === "off") {
    return <Grid cols={cols}>{samples.map(renderSample)}</Grid>;
  }
  if (state.status === "loading") return <Empty>Loading...</Empty>;
  if (state.status === "error") {
    return <Empty>Sorry, this could not be loaded right now. Please try again later.</Empty>;
  }
  if (!state.data || state.data.length === 0) return <Empty>{emptyText}</Empty>;
  return <Grid cols={cols}>{state.data.map(renderItem)}</Grid>;
}
