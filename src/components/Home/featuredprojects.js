import React from "react";
import { Link } from "react-router-dom";
import { FEATURED_PROJECTS } from "../../data/profile";
import { QUERIES, imageUrl, projectBadge, useSanity } from "../../lib/sanity";
import { Reveal, SectionHead } from "./shared";

function FeaturedProjects() {
  const state = useSanity(QUERIES.featuredProjects);
  const items =
    state.status === "off"
      ? FEATURED_PROJECTS.map((p) => ({ ...p, _id: p.title, description: p.text }))
      : state.status === "ready"
      ? state.data || []
      : [];

  return (
    <section className="hm-section">
      <div className="hm-wrap">
        <SectionHead eyebrow="Game projects" title="Selected games" />
        {state.status === "loading" && <p className="hm-body">Loading...</p>}
        {state.status === "error" && <p className="hm-body">Projects could not be loaded right now.</p>}
        {state.status === "ready" && items.length === 0 && (
          <p className="hm-body">Featured projects will appear here.</p>
        )}
        <div className="hm-grid hm-grid-2">
          {items.map((p, i) => {
            const badge = projectBadge(p.title);
            return (
              <Reveal key={p._id} delay={(i % 2) * 0.08}>
                <article className="hm-card hm-project">
                  {p.coverUrl ? (
                    <img className="hm-cover-img" src={imageUrl(p.coverUrl, 900)} alt={p.coverAlt || ""} loading="lazy" />
                  ) : (
                    <div className="hm-cover" style={{ "--mix": (p.mix || badge.mix) + "%" }} aria-hidden="true">
                      <span>{p.initials || badge.initials}</span>
                    </div>
                  )}
                  <div className="hm-project-body">
                    {p.tags && p.tags.length > 0 && (
                      <ul className="hm-tags">
                        {p.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    <h3>{p.title}</h3>
                    {p.description && <p>{p.description}</p>}
                    <Link to="/projects" className="hm-more">
                      View details <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="hm-center">
          <Link to="/projects" className="hm-btn">
            Explore all projects
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default FeaturedProjects;
