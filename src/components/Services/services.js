import React from "react";
import "./services.css";
import WebDev from "../../assets/web-development.png";
import MobileDev from "../../assets/mobile-development.png";
import Cpp from "../../assets/c++.png";
import Java from "../../assets/java.png";
import HTML from "../../assets/html.png";
import CSS from "../../assets/css.png";
import JavaScript from "../../assets/javascript.png";
import Github from "../../assets/github.png";
import Tailwind from "../../assets/tailwind.png";
import Python from "../../assets/python.png";

function Services() {
  return (
    <section id="service">
      <span className="serviceTitle">What I do </span>
      <span className="serviceDesc">
        I am a passionate software engineer with experience in web development
        and Android application development. I have a strong understanding of
        frontend development and am proficient in HTML, CSS and JavaScript.
        TypeScript and Tailwind CSS are what I am currently learning. I am also
        proficient in C++ and Java for Android application development.
        Moreover, I have a basic knowledge of Python.{" "}
      </span>
      <div className="serviceBars">
        <div className="devBar">
          <img src={WebDev} alt="WebDev" className="devBarImg" />
          <div className="devBarText">
            <h2>Web development</h2>
            <p>
              Skill: HTML, CSS, Tailwind, JavaScript, TypeScript, Java, Python
            </p>
          </div>
        </div>
        <div className="devBar">
          <img src={MobileDev} alt="MobileDev" className="devBarImg" />
          <div className="devBarText">
            <h2>Android application development</h2>
            <p>Skill: Java, Python, XML</p>
          </div>
        </div>
      </div>

      <div className="skillsImgs">
        <img src={Cpp} alt="C++" className="skillImg" />
        <img src={Java} alt="Java" className="skillImg" />
        <img src={JavaScript} alt="JavaScript" className="skillImg" />
        <img src={Python} alt="Python" className="skillImg" />
        <img src={HTML} alt="HTML" className="skillImg" />
        <img src={CSS} alt="CSS" className="skillImg" />
        <img src={Tailwind} alt="Tailwind" className="skillImg" />
        <img src={Github} alt="Github" className="skillImg" />
      </div>
    </section>
  );
}

export default Services;
