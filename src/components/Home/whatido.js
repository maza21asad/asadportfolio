import React from "react";
import { Link } from "react-router-dom";
import { SERVICES } from "../../data/profile";
import { Icon, Reveal, SectionHead } from "./shared";

function WhatIDo() {
  return (
    <section className="hm-section hm-alt">
      <div className="hm-wrap">
        <SectionHead eyebrow="What I do" title="Games first, then the web">
          <Link to="/projects" className="hm-more">
            View all work <span aria-hidden="true">→</span>
          </Link>
        </SectionHead>
        <div className="hm-grid hm-grid-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="hm-card">
                <span className="hm-icon">
                  <Icon name={s.icon} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatIDo;
