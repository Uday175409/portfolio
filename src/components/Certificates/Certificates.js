import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import CertificateCard from "./CertificateCard";
import certificatesData from "../../Assets/certificates/certificates.json";
import badgesData from "../../Assets/certificates/badge/badges.json";
// import Particle from "../Particle";

const certificateFilesContext = require.context(
  "../../Assets/certificates",
  true,
  /\.(pdf|png|jpe?g|webp)$/i
);

const availableAssetKeys = new Set(certificateFilesContext.keys());

function resolveCertificateAsset(rawPath) {
  if (!rawPath || typeof rawPath !== "string") {
    return { assetUrl: null, isImage: false };
  }

  let normalized = rawPath.trim().replace(/\\/g, "/");
  normalized = normalized.replace(/^(?:src\/)?Assets\/certificates\//i, "");
  normalized = normalized.replace(/^\.\//, "");
  const contextKey = `./${normalized}`;

  if (!availableAssetKeys.has(contextKey)) {
    return { assetUrl: null, isImage: false };
  }

  return {
    assetUrl: certificateFilesContext(contextKey),
    isImage: /\.(png|jpe?g|webp)$/i.test(normalized),
  };
}

function resolveBadgeImage(rawImage) {
  if (!rawImage || typeof rawImage !== "string") {
    return "";
  }

  const trimmed = rawImage.trim();
  if (/^(https?:\/\/|data:)/i.test(trimmed)) {
    return trimmed;
  }

  const direct = resolveCertificateAsset(trimmed);
  if (direct.assetUrl) {
    return direct.assetUrl;
  }

  const withBadgeFolder = resolveCertificateAsset(`badge/${trimmed}`);
  return withBadgeFolder.assetUrl || "";
}

function normalizePriority(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return Number.NEGATIVE_INFINITY;
}

function sortByPriority(items) {
  return items
    .map((item, index) => ({ ...item, _order: index }))
    .sort((a, b) => {
      if (a.priority !== b.priority) {
        return b.priority - a.priority;
      }
      return a._order - b._order;
    });
}

function Certificates() {
  const [activeFilter, setActiveFilter] = useState("all");

  const handleButtonClick = (filterType) => {
    setActiveFilter(filterType);
  };

  const certificateItems = (Array.isArray(certificatesData) ? certificatesData : [])
    .filter((cert) => cert && cert.title && (cert.file || cert.path || cert.certificatePath))
    .map((cert) => {
      const rawFile = cert.file || cert.path || cert.certificatePath;
      const { assetUrl, isImage } = resolveCertificateAsset(rawFile);
      const rawCategory = (cert.category || "").trim().toLowerCase();
      const category =
        rawCategory === "participation"
          ? "Participation"
          : rawCategory === "professional"
          ? "Professional"
          : "Course";

      return {
        title: cert.title,
        description: cert.description || "",
        category,
        certificatePath: assetUrl,
        isImage,
        issuer: cert.issuer || "",
        date: cert.date || "",
        priority: normalizePriority(cert.priority),
        featured: Boolean(cert.featured || cert.highlight),
        highlightLabel: cert.highlightLabel || "Featured Certification",
      };
    })
    .filter((cert) => Boolean(cert.certificatePath));

  const professionalCertificates = sortByPriority(
    certificateItems.filter((cert) => cert.category === "Professional")
  );

  const courseCertificates = sortByPriority(
    certificateItems.filter((cert) => cert.category === "Course")
  );

  const participationCertificates = sortByPriority(
    certificateItems.filter((cert) => cert.category === "Participation")
  );

  const badgeCertificates = sortByPriority(
    (Array.isArray(badgesData) ? badgesData : [])
      .filter(
        (badge) =>
          (badge?.name || badge?.title) &&
          (badge?.link || badge?.url || badge?.image || badge?.file)
      )
      .map((badge) => {
        const name = badge.name || badge.title;
        const resolvedImage = resolveBadgeImage(badge.image || badge.file || "");
        const link = badge.link || badge.url || resolvedImage || "";
        let domain = "";
        try {
          if (/^https?:\/\//i.test(link)) {
            domain = new URL(link).hostname.replace(/^www\./, "");
          }
        } catch {
          domain = "";
        }

        return {
          title: name,
          description:
            badge.description ||
            (badge.issuer
              ? `Verified digital badge issued by ${badge.issuer}.`
              : domain
              ? `Verified digital badge hosted on ${domain}.`
              : "Verified digital badge and credential."),
          category: "Badge",
          issuer: badge.issuer || domain || "",
          date: badge.date || "",
          badgeLink: link,
          badgeImage: resolvedImage,
          priority: normalizePriority(badge.priority),
          featured: Boolean(badge.featured || badge.highlight),
          highlightLabel: badge.highlightLabel || "Featured Badge",
        };
      })
  );

  const allCertificates = sortByPriority([
    ...certificateItems,
    ...badgeCertificates,
  ]);

  const filteredCertificates = () => {
    if (activeFilter === "professional") {
      return professionalCertificates;
    } else if (activeFilter === "course") {
      return courseCertificates;
    } else if (activeFilter === "participation") {
      return participationCertificates;
    } else if (activeFilter === "badge") {
      return badgeCertificates;
    }
    return allCertificates;
  };

  const filterButtons = [
    {
      key: "all",
      label: `All Certificates (${allCertificates.length})`,
      minWidth: "200px",
    },
    {
      key: "professional",
      label: `Professional Certificates (${professionalCertificates.length})`,
      minWidth: "220px",
    },
    {
      key: "course",
      label: `Course Certificates (${courseCertificates.length})`,
      minWidth: "200px",
    },
    {
      key: "participation",
      label: `Participation Certificates (${participationCertificates.length})`,
      minWidth: "220px",
    },
    {
      key: "badge",
      label: `Badges (${badgeCertificates.length})`,
      minWidth: "180px",
    },
  ];

  const visibleItems = filteredCertificates();

  return (
    <Container fluid className="project-section">
      {/* <Particle /> - TEMPORARILY DISABLED FOR TESTING */}
      <Container>
        <h1 className="project-heading">
          My <strong className="purple">Certificates </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are my achievements, badges, and certificates from various
          courses and competitions.
        </p>

        {/* Filter Buttons */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
            position: "relative",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              flexWrap: "wrap",
              position: "relative",
              zIndex: 1001,
            }}
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleButtonClick(btn.key);
                }}
                style={{
                  padding: "12px 24px",
                  backgroundColor:
                    activeFilter === btn.key ? "#6f42c1" : "transparent",
                  color: activeFilter === btn.key ? "white" : "#6f42c1",
                  border: "2px solid #6f42c1",
                  borderRadius: "25px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                  transition: "all 0.3s ease",
                  minWidth: btn.minWidth,
                  position: "relative",
                  zIndex: 1002,
                  pointerEvents: "auto",
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {visibleItems.length > 0 ? (
            visibleItems.map((certificate, index) => (
              <Col
                md={4}
                className="project-card"
                key={`${certificate.category}-${certificate.title}-${index}`}
              >
                <CertificateCard
                  title={certificate.title}
                  description={certificate.description}
                  category={certificate.category}
                  certificatePath={certificate.certificatePath}
                  isImage={certificate.isImage}
                  badgeLink={certificate.badgeLink}
                  badgeImage={certificate.badgeImage}
                  issuer={certificate.issuer}
                  date={certificate.date}
                  featured={certificate.featured}
                  highlightLabel={certificate.highlightLabel}
                />
              </Col>
            ))
          ) : (
            <Col md={8} className="text-center py-5">
              <p style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "1.1em" }}>
                {activeFilter === "badge"
                  ? "Badges coming soon!"
                  : "No certificates found in this category."}
              </p>
            </Col>
          )}
        </Row>
      </Container>
    </Container>
  );
}

export default Certificates;
