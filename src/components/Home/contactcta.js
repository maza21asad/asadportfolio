import React from "react";
import { Link } from "react-router-dom";
import { EMAIL } from "../../data/profile";
import { Reveal } from "./shared";

function ContactCta() {
  return (
    <section className="hm-section hm-alt">
      <Reveal className="hm-wrap hm-cta">
        <span className="hm-eyebrow">Contact</span>
        <h2 className="hm-h2">Have a project or a game in mind?</h2>
        <p className="hm-body">
          Write to <a href={"mailto:" + EMAIL}>{EMAIL}</a> or use the form.
        </p>
        <Link to="/contact" className="hm-btn">
          Get in touch
        </Link>
      </Reveal>
    </section>
  );
}

export default ContactCta;
