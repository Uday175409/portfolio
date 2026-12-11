import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  BsHouse,
  BsPerson,
  BsCodeSlash,
  BsAward,
  BsMortarboard,
  BsFileEarmarkText,
  BsList,
  BsX,
  BsSun,
  BsMoonStars,
} from "react-icons/bs";

const NAV_ITEMS = [
  { to: "/", label: "Home", icon: BsHouse, end: true },
  { to: "/about", label: "About", icon: BsPerson },
  { to: "/project", label: "Projects", icon: BsCodeSlash },
  { to: "/certificates", label: "Certificates", icon: BsAward },
  { to: "/academic", label: "Academic", icon: BsMortarboard },
  { to: "/resume", label: "Resume", icon: BsFileEarmarkText },
];

function NavBar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === "dark";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-nav${scrolled ? " site-nav--scrolled" : ""}`}>
      <div className="container site-nav__inner">
        <Link
          to="/"
          className="site-nav__brand"
          aria-label="Uday Chauhan home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="site-nav__monogram" aria-hidden="true">
            UC
          </span>
          <span>Uday Chauhan</span>
        </Link>

        <div className="site-nav__controls">
          <nav aria-label="Primary navigation">
            <ul
              id="primary-navigation"
              className={`site-nav__links${
                menuOpen ? " site-nav__links--open" : ""
              }`}
            >
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `site-nav__link${isActive ? " site-nav__link--active" : ""}`
                    }
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={isDark}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? (
              <>
                <BsSun size={15} aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <BsMoonStars size={14} aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="site-nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <BsX size={22} aria-hidden="true" />
            ) : (
              <BsList size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
