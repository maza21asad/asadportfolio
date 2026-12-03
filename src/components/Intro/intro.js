import React from "react";
import "./intro.css";
import bgImg from "../../assets/Asad.png";
import hireMe from "../../assets/hire-me.png";

function Intro() {
  const goToContact = () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="intro">
      <div className="introContent">
        <span className="greeting">Assalamualaikum, </span>
        <span className="introText">
          I'm <span className="intoAsad">Mohammed Asaduzzaman Asad</span> <br />{" "}
          Software Engineer
        </span>
        <p className="introPara">
          I'm a recent graduate with a Bachelor of Engineering in Software
          Engineering from Xiamen University Malaysia.
        </p>
        <button className="hireMeBtn" onClick={goToContact}>
          <img src={hireMe} alt="" className="hireMe" />
          Hire Me
        </button>
      </div>
      <img
        src={bgImg}
        alt="Portrait of Mohammed Asaduzzaman Asad"
        className="bgImg"
      />
    </section>
  );
}

export default Intro;
