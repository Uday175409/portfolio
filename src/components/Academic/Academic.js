import React from "react";
import AcademicCard from "./AcademicCard";
import academicData from "../../data/academic.json";
import { resolveAcademicAsset } from "../../utils/assetResolver";

function Academic() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <div>
            <h1>Academic results</h1>
            <p
              className="section-header__lead"
              style={{ marginTop: "var(--space-sm)" }}
            >
              Verified marksheets and semester performance reports from Class 10
              through B.E. Computer Engineering Semester 6 at LJIET.
            </p>
          </div>
        </div>

        <div className="card-grid-4">
          {academicData.map((academic, index) => (
            <div
              key={academic.title}
              className="motion-enter"
              style={{ animationDelay: `${Math.min(index, 7) * 35}ms` }}
            >
              <AcademicCard
                title={academic.title}
                year={academic.year}
                image={resolveAcademicAsset(academic.image)}
                description={academic.description}
                score={academic.score}
                scoreType={academic.scoreType}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Academic;
