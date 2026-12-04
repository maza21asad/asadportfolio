import React from "react";
import { Link } from "react-router-dom";
import { ACTIVITY_TILES, SAMPLE_RESULTS } from "../../data/profile";
import { Reveal, SectionHead } from "./shared";
import { QUERIES, formatDate, useSanity } from "../../lib/sanity";

function ActivitiesPreview() {
  const runs = useSanity(QUERIES.latestRuns);
  const real = runs.status === "ready" && runs.data && runs.data.length > 0;
  const hide = runs.status === "ready" && !real;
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

        {!hide && (
          <>
            <h3 className="hm-sub">Latest running results</h3>
            <div className="hm-grid hm-grid-3">
              {real
                ? runs.data.map((r, i) => (
                    <Reveal key={r._id} delay={i * 0.08}>
                      <article className="hm-card hm-result">
                        <span className="hm-when">
                          {[formatDate(r.date), r.distance].filter(Boolean).join(" · ")}
                        </span>
                        <h4>{r.title}</h4>
                        {r.description && <p>{r.description}</p>}
                      </article>
                    </Reveal>
                  ))
                : SAMPLE_RESULTS.map((text, i) => (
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
          </>
        )}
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
