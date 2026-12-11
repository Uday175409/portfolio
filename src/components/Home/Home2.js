import React from "react";
import { Link } from "react-router-dom";
import { BsArrowRight, BsPerson } from "react-icons/bs";
import myImg from "../../Assets/avatar.svg";

function Home2() {
  return (
    <section className="page-section" id="about">
      <div className="container intro-split">
        <div>
          <h2 style={{ marginBottom: "var(--space-lg)" }}>
            Full-stack systems meet data engineering
          </h2>
          <div className="intro-split__body">
            <p>
              I am a Computer Engineering student at LJIET and a Data Engineer
              Intern at Kenexai, focused on building reliable data pipelines and
              full-stack web applications.
            </p>
            <p>
              My core stack spans{" "}
              <span className="intro-split__em">
                Python, SQL, Django, FastAPI, Flask, and React.js
              </span>
              , alongside{" "}
              <span className="intro-split__em">
                Databricks, Snowflake, PySpark, dbt, and Apache Airflow
              </span>{" "}
              for data migration, processing, and scheduled automation.
            </p>
            <p>
              I enjoy pairing clean APIs and data architectures with responsive,
              thoughtful user interfaces.
            </p>
          </div>
          <div style={{ marginTop: "var(--space-lg)" }}>
            <Link to="/about" className="btn-studio btn-studio--primary">
              <BsPerson size={16} aria-hidden="true" />
              <span>More about me</span>
              <BsArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="intro-split__card">
          <img
            src={myImg}
            alt="Uday Chauhan avatar illustration"
            width="240"
            height="240"
          />
        </div>
      </div>
    </section>
  );
}

export default Home2;
