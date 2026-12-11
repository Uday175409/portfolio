import React from "react";
import { Link } from "react-router-dom";
import { BsArrowRight, BsMortarboard } from "react-icons/bs";
import profile from "../../data/profile.json";

function AcademicPreview() {
  return (
    <div className="contrast-card">
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "var(--space-md)",
          }}
        >
          <span className="contrast-card__stat">
            {profile.cgpa || "8.88"}
          </span>
          <BsMortarboard
            size={28}
            style={{ color: "var(--color-saffron)" }}
            aria-hidden="true"
          />
        </div>
        <h3 style={{ marginBottom: "var(--space-sm)" }}>Academic results</h3>
        <p className="contrast-card__desc">
          Verified marksheets from Class 10 and Class 12 through six semesters
          of B.E. Computer Engineering at LJIET.
        </p>
      </div>
      <div>
        <Link to="/academic" className="btn-studio btn-studio--dark-outline">
          <span>View academic results</span>
          <BsArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default AcademicPreview;
