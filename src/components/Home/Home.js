import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import { getSkillIcon } from "../../utils/skillIcons";
import profile from "../../data/profile.json";
import skillsData from "../../data/skills.json";
import Home2 from "./Home2";
import ProjectsPreview from "./ProjectsPreview";
import CertificatesPreview from "./CertificatesPreview";
import AcademicPreview from "./AcademicPreview";

const DOSSIER_TILES = [
  {
    label: "Current Role",
    value: "Data Engineer Intern, Kenexai",
    meta: "Dec 2025 – Present",
    to: "/resume",
    wide: true,
  },
  {
    label: "Certification",
    value: "Databricks Data Engineer Associate",
    meta: "Oct 2026",
    to: "/certificates",
    wide: false,
  },
  {
    label: "Education",
    value: "B.E. Computer Engineering, LJIET",
    meta: "8.88 CGPA",
    to: "/academic",
    wide: false,
  },
];

const MARQUEE_SKILLS = skillsData.skillset.slice(0, 16);

function StackMarqueeItem({ skill }) {
  const Icon = getSkillIcon(skill.icon);
  return (
    <span className="stack-marquee__pill">
      {Icon ? (
        <Icon
          size={16}
          style={{ color: "var(--color-accent)" }}
          aria-hidden="true"
        />
      ) : null}
      <span>{skill.name}</span>
    </span>
  );
}

function Home() {
  const roles = profile.roles || [profile.headline];
  const [roleIndex, setRoleIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || roles.length <= 1) return undefined;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [paused, roles.length]);

  return (
    <>
      <section className="hero-stage" id="home">
        <div className="container hero-stage__grid">
          <div className="motion-enter">
            <div className="hero-stage__status">
              <span className="hero-stage__dot" aria-hidden="true" />
              <span>{profile.location}</span>
            </div>

            <h1 className="hero-stage__title">{profile.name}</h1>

            <div
              className="hero-stage__role-wrap"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              <span key={roles[roleIndex]} className="hero-stage__role">
                {roles[roleIndex]}
              </span>
            </div>

            <p className="hero-stage__lead">{profile.summary}</p>

            <div className="hero-stage__actions">
              <Link to="/project" className="btn-studio btn-studio--saffron">
                <span>Explore projects</span>
                <BsArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/resume" className="btn-studio btn-studio--dark-outline">
                <span>View resume</span>
              </Link>
            </div>
          </div>

          <div
            className="hero-dossier motion-enter motion-delay-1"
            aria-label="Portfolio highlights"
          >
            {DOSSIER_TILES.map((tile) => (
              <Link
                key={tile.label}
                to={tile.to}
                className={`dossier-tile${
                  tile.wide ? " dossier-tile--wide" : ""
                }`}
              >
                <div className="dossier-tile__top">
                  <span className="dossier-tile__label">{tile.label}</span>
                  <span className="dossier-tile__time">{tile.meta}</span>
                </div>
                <div className="dossier-tile__top">
                  <span className="dossier-tile__value">{tile.value}</span>
                  <BsArrowRight
                    size={16}
                    className="dossier-tile__arrow"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="stack-marquee" aria-label="Core technical stack">
        <div className="stack-marquee__track">
          {MARQUEE_SKILLS.map((skill) => (
            <StackMarqueeItem key={skill.name} skill={skill} />
          ))}
          {MARQUEE_SKILLS.map((skill) => (
            <span
              key={`dup-${skill.name}`}
              className="stack-marquee__dup"
              aria-hidden="true"
            >
              <StackMarqueeItem skill={skill} />
            </span>
          ))}
        </div>
      </div>

      <Home2 />
      <ProjectsPreview />

      <section className="page-section--dark" aria-label="Credentials and academics">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Credentials and academic record</h2>
            </div>
            <p className="section-header__lead">
              Verified certifications, technical badges, and university
              performance reports.
            </p>
          </div>
          <div className="contrast-cards">
            <CertificatesPreview />
            <AcademicPreview />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
