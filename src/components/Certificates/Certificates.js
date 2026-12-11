import React, { useState, useMemo } from "react";
import { BsSearch } from "react-icons/bs";
import CertificateCard from "./CertificateCard";
import { getCertificatesCatalog } from "../../utils/certificatesLoader";

function Certificates() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const {
    allCertificates,
    professionalCertificates,
    courseCertificates,
    participationCertificates,
    badgeCertificates,
  } = useMemo(() => getCertificatesCatalog(), []);

  const filterButtons = [
    { key: "all", label: `All (${allCertificates.length})` },
    {
      key: "professional",
      label: `Professional (${professionalCertificates.length})`,
    },
    { key: "course", label: `Courses (${courseCertificates.length})` },
    {
      key: "participation",
      label: `Participation (${participationCertificates.length})`,
    },
    { key: "badge", label: `Badges (${badgeCertificates.length})` },
  ];

  const baseList =
    activeFilter === "professional"
      ? professionalCertificates
      : activeFilter === "course"
      ? courseCertificates
      : activeFilter === "participation"
      ? participationCertificates
      : activeFilter === "badge"
      ? badgeCertificates
      : allCertificates;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const visibleItems = trimmedQuery
    ? baseList.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmedQuery) ||
          item.description.toLowerCase().includes(trimmedQuery) ||
          item.issuer.toLowerCase().includes(trimmedQuery)
      )
    : baseList;

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <div>
            <h1>Certificates and badges</h1>
            <p
              className="section-header__lead"
              style={{ marginTop: "var(--space-sm)" }}
            >
              Professional certifications, coursework completions, competition
              participations, and verified technical badges.
            </p>
          </div>
        </div>

        <div className="filter-toolbar">
          <div
            className="filter-toolbar__tabs"
            role="tablist"
            aria-label="Certificate categories"
          >
            {filterButtons.map((btn) => {
              const isActive = activeFilter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(btn.key)}
                  className={`btn-studio btn-studio--tab${
                    isActive ? " btn-studio--tab-active" : ""
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div className="filter-toolbar__search">
            <BsSearch
              size={14}
              className="filter-toolbar__search-icon"
              aria-hidden="true"
            />
            <input
              type="search"
              className="filter-toolbar__input"
              placeholder="Filter by title or issuer…"
              aria-label="Search certificates and badges"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {visibleItems.length > 0 ? (
          <div key={`${activeFilter}-${trimmedQuery}`} className="card-grid-3">
            {visibleItems.map((certificate, index) => (
              <div
                key={`${certificate.category}-${certificate.title}-${index}`}
                className="motion-enter"
                style={{ animationDelay: `${Math.min(index, 5) * 35}ms` }}
              >
                <CertificateCard
                  title={certificate.title}
                  description={certificate.description}
                  category={certificate.category}
                  certificatePath={certificate.certificatePath}
                  isImage={certificate.isImage}
                  verifyLink={certificate.verifyLink}
                  badgeLink={certificate.badgeLink}
                  badgeImage={certificate.badgeImage}
                  issuer={certificate.issuer}
                  date={certificate.date}
                  featured={certificate.featured}
                  highlightLabel={certificate.highlightLabel}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>
              {trimmedQuery
                ? `No credentials matched “${searchQuery}”.`
                : activeFilter === "badge"
                ? "Badges coming soon."
                : "No certificates found in this category."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Certificates;
