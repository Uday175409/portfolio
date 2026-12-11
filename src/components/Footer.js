import React from "react";
import { Link } from "react-router-dom";
import { BsGithub, BsTwitter, BsLinkedin, BsInstagram } from "react-icons/bs";
import profile from "../data/profile.json";

const SOCIAL_ICONS = {
  github: BsGithub,
  twitter: BsTwitter,
  linkedin: BsLinkedin,
  instagram: BsInstagram,
};

const FOOTER_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/project", label: "Projects" },
  { to: "/certificates", label: "Certificates" },
  { to: "/academic", label: "Academic" },
  { to: "/resume", label: "Resume" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div>
            <p className="site-footer__wordmark">{profile.name}</p>
            <p
              style={{
                color: "var(--color-dark-muted)",
                marginTop: "var(--space-xs)",
              }}
            >
              {profile.headline}
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="site-footer__nav">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__credit">
            Designed and Developed by {profile.name}
          </p>
          <ul className="site-footer__socials">
            {profile.social.map((item) => {
              const Icon = SOCIAL_ICONS[item.id] || BsGithub;
              return (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="site-footer__social-link"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
