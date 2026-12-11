import React from "react";
import { Link } from "react-router-dom";
import { BsArrowRight, BsAward } from "react-icons/bs";
import { getCertificatesCatalog } from "../../utils/certificatesLoader";

function CertificatesPreview() {
  const { allCertificates } = getCertificatesCatalog();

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
          <span className="contrast-card__stat">{allCertificates.length}</span>
          <BsAward
            size={28}
            style={{ color: "var(--color-saffron)" }}
            aria-hidden="true"
          />
        </div>
        <h3 style={{ marginBottom: "var(--space-sm)" }}>
          Certificates &amp; badges
        </h3>
        <p className="contrast-card__desc">
          Databricks Certified Data Engineer Associate, coursework completions,
          competitions, and 22 Databricks badges.
        </p>
      </div>
      <div>
        <Link to="/certificates" className="btn-studio btn-studio--saffron">
          <span>View certificates</span>
          <BsArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default CertificatesPreview;
