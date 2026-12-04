import React from "react";
import { Link } from "react-router-dom";
import { ACTIVITY_TILES, SAMPLE_RESULTS } from "../../data/profile";
import { Reveal, SectionHead } from "./shared";

function ActivitiesPreview() {
  return (
    <section className="hm-section hm-alt">
      <div className="hm-wrap">
        <SectionHead eyebrow="Beyond code" title="Events, running and photography">
          <Link to="/activities" className="hm-more">
            See all activities <span aria-hidden="true">→</span>
          </Link>
        </SectionHead>
        <div className="hm-grid hm-grid-4">
          {ACTIVITY_TILES.map((t, i) => (
            <Reveal key={t.to} delay={i * 0.08}>
              <Link to={t.to} className="hm-card hm-tile">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <span className="hm-more" aria-hidden="true">
                  Open →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <h3 className="hm-sub">Latest running results</h3>
        <div className="hm-grid hm-grid-3">
          {SAMPLE_RESULTS.map((text, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <article className="hm-card hm-result">
                <span className="hm-badge">Sample entry</span>
                <h4>Race name</h4>
                <p>{text}</p>
                <div className="hm-cert">Certificate · Result link</div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="hm-center">
          <Link to="/activities/running" className="hm-btn">
            See all results
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default ActivitiesPreview;
