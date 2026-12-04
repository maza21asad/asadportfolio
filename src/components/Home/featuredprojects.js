import React from "react";
import { Link } from "react-router-dom";
import { FEATURED_PROJECTS } from "../../data/profile";
import { Reveal, SectionHead } from "./shared";

function FeaturedProjects() {
  return (
    <section className="hm-section">
      <div className="hm-wrap">
        <SectionHead eyebrow="Game projects" title="Selected games" />
        <div className="hm-grid hm-grid-2">
          {FEATURED_PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <article className="hm-card hm-project">
                <div
                  className="hm-cover"
                  style={{ "--mix": p.mix + "%" }}
                  aria-hidden="true"
                >
                  <span>{p.initials}</span>
                </div>
                <div className="hm-project-body">
                  <ul className="hm-tags">
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <Link to="/projects" className="hm-more">
                    View details <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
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
