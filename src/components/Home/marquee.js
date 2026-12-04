import React from "react";
import { SKILLS } from "../../data/profile";

function Marquee() {
  const row = SKILLS.concat(SKILLS);
  return (
    <section className="hm-marquee" aria-label="Skills">
      <p className="hm-sr">{SKILLS.join(", ")}</p>
      <div className="hm-track" aria-hidden="true">
        {row.map((s, i) => (
          <span key={s + i}>{s}</span>
        ))}
      </div>
    </section>
  );
}

export default Marquee;
