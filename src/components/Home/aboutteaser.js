import React from "react";
import { Link } from "react-router-dom";
import { FACTS } from "../../data/profile";
import { Reveal, SectionHead } from "./shared";

function AboutTeaser() {
  return (
    <section className="hm-section">
      <div className="hm-wrap hm-two">
        <div>
          <SectionHead eyebrow="About" title="More than a job title" />
          <Reveal delay={0.1}>
            <p className="hm-body">
              I'm a game developer and software engineer who also runs
              marathons, takes photographs and plays cricket and football. This
              site keeps all of it in one place.
            </p>
            <Link to="/about" className="hm-more">
              More about me <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <dl className="hm-facts">
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export default AboutTeaser;
