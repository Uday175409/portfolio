import React from "react";
import { BsChevronRight } from "react-icons/bs";
import profile from "../../data/profile.json";

function AboutCard() {
  const { about } = profile;

  return (
    <div className="intro-split__body">
      <p>{about.intro}</p>
      <p>{about.focus}</p>
      <p>Outside of coursework and client work, I focus on:</p>

      <ul className="activity-list">
        {about.activities.map((activity) => (
          <li className="activity-list__item" key={activity}>
            <BsChevronRight
              size={14}
              className="activity-list__icon"
              aria-hidden="true"
            />
            <span>{activity}</span>
          </li>
        ))}
      </ul>

      <blockquote className="about-quote">
        <p>“{about.quote}”</p>
        <footer className="about-quote__author">— {about.quoteAuthor}</footer>
      </blockquote>
    </div>
  );
}

export default AboutCard;
