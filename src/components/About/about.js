import { useState } from "react";
import "./about.css";

const TABS = [
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "volunteering", label: "Volunteering" },
  { id: "sports", label: "Sports" },
];

function About() {
  const [activeTab, setActiveTab] = useState("education");

  const panelClass = (id) =>
    "tab-contents" + (activeTab === id ? " active-tab" : "");

  return (
    <section id="about">
      <span className="aboutTitle">About Me </span>
      <span className="aboutDesc">
        I am a passionate software engineer with experience in web development
        and Android application development.
      </span>
      <div className="tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={
              "tab-links" + (activeTab === tab.id ? " active-link" : "")
            }
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* ---------------Education---------------- */}
      <div className={panelClass("education")} id="education">
        <ul>
          <li>
            <span>Bachelor of Engineering in Software Engineering</span>
            <br />
            Xiamen University Malaysia
            <br />
            [Sepang, Selangor, Malaysia]
            <br />
            February 2018 - September 2023
          </li>
          <li>
            <span>Higher Secondary Certificate (HSC)</span>
            <br />
            Chattogram Biggan College
            <br />
            [Chattogram, Bangladesh]
            <br />
            2016
          </li>
          <li>
            <span>Secondary School Certificate (SSC)</span>
            <br />
            Mirza Ahmed Ispahani Smrity Biddalaya
            <br />
            [Chattogram, Bangladesh]
            <br />
            2014
          </li>
          <li>
            <span>Junior School Certificate (JSC)</span>
            <br />
            Mirza Ahmed Ispahani Smrity Biddalaya
            <br />
            [Chattogram, Bangladesh]
            <br />
            2011
          </li>
        </ul>
      </div>
      {/* ----------------Experience----------------- */}
      <div className={panelClass("experience")} id="experience">
        <ul>
          <li>
            <span>Software Engineer Intern</span>
            <br />
            Ronas Network &amp; Services
            <br />
            [Cyberjaya, Malaysia]
            <br />
            February 2023 - June 2023 (5 months)
            <br />
            <ul>
              <li>
                Assisted in website development enabling video conversations
                between technicians and customers, featuring dynamic tools like
                on-screen drawing and arrow creation for enhanced visual
                communication.
              </li>
              <li>
                Collaborated on user-friendly, responsive design aligned with
                project specs. Used JavaScript, React.js, HTML5 and CSS to
                enhance UI/UX.
              </li>
              <li>
                Rigorously tested code, ensuring top quality and user
                satisfaction.
              </li>
              <li>
                Managed code repositories via GitHub, optimizing collaboration.
              </li>
              <li>
                Gained insights into front-end, real-time communication, and
                user experience.
              </li>
              <li>
                Expanded skills to Native Mobile Development for project
                continuity.
              </li>
            </ul>
          </li>
        </ul>
      </div>
      {/* ---------------Volunteering------------------ */}
      <div className={panelClass("volunteering")} id="volunteering">
        <ul>
          <li>
            <span>Assistance Volunteer</span>
            <br />
            Standard Chartered
            <br />
            30 September 2023 &amp; 1 October 2023
            <br />I proudly volunteered at the Kuala Lumpur Standard Chartered
            Marathon 2023, representing Xiamen University Malaysia. Assisted in
            orchestrating a seamless event, enhancing community engagement, and
            promoting health and fitness. I am grateful for the opportunity to
            contribute to this inspiring community initiative!
          </li>
          <li>
            <span>
              Voting Administrator (Leader) for the event of "Student Council
              Election For Batch 2020"{" "}
            </span>
            <br />
            Xiamen University Malaysia Student Council
            <br />
            November 2019 - December 2019
            <br />
            As the Voting Administrator Leader, I was responsible for ensuring a
            fair, transparent, and efficient electoral process. I led a team to
            manage all aspects of the election, from voter registration to
            ballot counting, aiming to uphold democracy and ensure every
            student's voice was heard. My commitment was to foster an inclusive
            atmosphere and maintain the integrity of the election, empowering
            students to shape their future.
          </li>
        </ul>
      </div>
      {/* ---------------Sports------------------ */}
      <div className={panelClass("sports")} id="sports">
        <ul>
          <li>
            <span>Outdoor:</span> Cricket, Football, Track and Field, Badminton,
            Dodgeball.{" "}
          </li>
          <li>
            <span>Indoor:</span> Chess.{" "}
          </li>
        </ul>
      </div>
    </section>
  );
}

export default About;
