import React from "react";
import { Link } from "react-router-dom";
import { CERTIFICATION, EDUCATION, EXPERIENCE } from "../../data/profile";
import { Reveal, SectionHead } from "./shared";

function Timeline({ title, items }) {
  return (
    <div>
      <h3 className="hm-sub">{title}</h3>
      <ol className="hm-timeline">
        {items.map((e, i) => (
          <Reveal as="li" key={e.title + e.when} delay={i * 0.07}>
            {e.when && <span className="hm-when">{e.when}</span>}
            <h4>{e.title}</h4>
            <p>{e.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function Journey() {
  return (
    <section className="hm-section">
      <div className="hm-wrap">
        <SectionHead eyebrow="Journey" title="Work and education">
          <Link to="/about" className="hm-more">
            Read the full story <span aria-hidden="true">→</span>
          </Link>
        </SectionHead>
        <div className="hm-two">
          <Timeline title="Experience" items={EXPERIENCE} />
          <div>
            <Timeline title="Education" items={EDUCATION} />
            <Reveal>
              <p className="hm-note">
                <strong>Certification.</strong> {CERTIFICATION}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;
