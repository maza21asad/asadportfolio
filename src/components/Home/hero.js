import React from "react";
import { Link } from "react-router-dom";
import "./home.css";
import photo from "../../assets/Asad.png";

function Hero() {
  return (
    <section className="hm-hero">
      <div className="hm-wrap">
        <div className="hm-hero-copy">
          <span className="hm-eyebrow hm-rise" style={{ "--d": "0.05s" }}>
            Game developer · Software engineer
          </span>
          <h1 className="hm-h1">
            <span className="hm-line">
              <span className="hm-rise" style={{ "--d": "0.15s" }}>
                I make <em>games</em>
              </span>
            </span>{" "}
            <span className="hm-line">
              <span className="hm-rise" style={{ "--d": "0.3s" }}>
                &amp; software.
              </span>
            </span>
          </h1>
          <span className="hm-rule hm-rise" style={{ "--d": "0.45s" }} />
          <p className="hm-lead hm-rise" style={{ "--d": "0.55s" }}>
            I'm Mohammed Asaduzzaman Asad, from Chattogram, Bangladesh. I build
            Unity games for Android, iOS, PC and WebGL, and websites in React
            and Shopify. Outside work I run marathons and shoot photos.
          </p>
          <Link to="/about" className="hm-play hm-rise" style={{ "--d": "0.7s" }}>
            <span className="hm-play-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5l11 7-11 7z" />
              </svg>
            </span>
            <span>
              <strong>About me</strong>
              <small>Engineer, runner, photographer</small>
            </span>
          </Link>
        </div>
      </div>
      <div className="hm-hero-visual">
        <img src={photo} alt="Portrait of Mohammed Asaduzzaman Asad" />
      </div>
    </section>
  );
}

export default Hero;
