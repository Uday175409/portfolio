import React from "react";
import { BsGithub, BsGlobe } from "react-icons/bs";

function ProjectCards(props) {
  return (
    <article
      className={`studio-card${
        props.horizontal ? " studio-card--horizontal" : ""
      }`}
    >
      <div className="studio-card__media">
        <img
          src={props.imgPath}
          alt={props.title}
          loading="lazy"
          width="640"
          height="400"
          className="studio-card__img"
        />
      </div>

      <div className="studio-card__body">
        <h3 className="studio-card__title studio-card__title--uniform">
          {props.title}
        </h3>

        {Array.isArray(props.stack) && props.stack.length > 0 && (
          <div className="chip-row">
            {props.stack.map((tech) => (
              <span className="studio-chip" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        )}

        <p
          className={`studio-card__desc${
            props.horizontal ? "" : " studio-card__desc--clamped"
          }`}
        >
          {props.description}
        </p>

        <div className="studio-card__footer">
          <div className="studio-card__actions">
            <a
              href={props.ghLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio btn-studio--compact btn-studio--primary"
            >
              <BsGithub size={14} aria-hidden="true" />
              <span>{props.isBlog ? "Blog" : "GitHub"}</span>
            </a>

            {!props.isBlog && props.demoLink && (
              <a
                href={props.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-studio btn-studio--compact"
              >
                <BsGlobe size={14} aria-hidden="true" />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCards;
