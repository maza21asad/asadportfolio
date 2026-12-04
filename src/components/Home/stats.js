import React from "react";
import { STATS } from "../../data/profile";
import { CountUp, Reveal } from "./shared";

function Stats() {
  return (
    <section className="hm-stats">
      <div className="hm-wrap hm-grid hm-grid-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="hm-stat">
              <strong>
                <CountUp value={s.value} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Stats;
