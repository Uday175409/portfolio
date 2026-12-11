import React from "react";
import AboutCard from "./AboutCard";
import Techstack from "./Techstack";
import Toolstack from "./Toolstack";
import Github from "./Github";
import laptopImg from "../../Assets/about.png";

function About() {
  return (
    <>
      <section className="page-section">
        <div className="container intro-split">
          <div className="motion-enter">
            <h1 style={{ marginBottom: "var(--space-lg)" }}>About me</h1>
            <AboutCard />
          </div>
          <div className="intro-split__card motion-enter motion-delay-1">
            <img
              src={laptopImg}
              alt="Developer workstation"
              width="320"
              height="240"
            />
          </div>
        </div>
      </section>

      <section className="page-section--sand">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Professional skillset</h2>
              <p
                className="section-header__lead"
                style={{ marginTop: "var(--space-sm)" }}
              >
                Languages, full-stack frameworks, data engineering platforms,
                and databases I work with.
              </p>
            </div>
          </div>
          <Techstack />
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 style={{ marginBottom: "var(--space-xl)" }}>Tools I use</h2>
          <Toolstack />
        </div>
      </section>

      <section className="page-section--sand">
        <div className="container">
          <Github />
        </div>
      </section>
    </>
  );
}

export default About;
