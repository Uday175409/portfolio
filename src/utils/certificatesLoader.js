import professionalData from "../Assets/certificates/professional/professional.json";
import coursesData from "../Assets/certificates/course/courses.json";
import participationData from "../Assets/certificates/participation/participation.json";
import badgesData from "../Assets/certificates/badge/badges.json";
import { resolveCertificateAsset, resolveBadgeImage } from "./assetResolver";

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

function mapCertificateEntries(entries, defaultCategory, folder) {
  if (!Array.isArray(entries)) {
    return [];
  }

  return entries
    .filter(
      (cert) =>
        cert &&
        (cert.title || cert.name) &&
        (cert.file || cert.path || cert.certificatePath || cert.link || cert.url)
    )
    .map((cert) => {
      const title = cert.title || cert.name;
      const rawFile = cert.file || cert.path || cert.certificatePath || "";
      const { assetUrl, isImage } = rawFile
        ? resolveCertificateAsset(rawFile, folder)
        : { assetUrl: null, isImage: false };
      const verifyLink = (cert.link || cert.url || "").trim();

      return {
        title,
        description: cert.description || "",
        category: cert.category || defaultCategory,
        certificatePath: assetUrl,
        isImage,
        verifyLink,
        issuer: cert.issuer || "",
        date: cert.date || "",
        priority: normalizePriority(cert.priority),
        featured: Boolean(cert.featured || cert.highlight),
        highlightLabel: cert.highlightLabel || "Featured Certification",
      };
    })
    .filter((cert) => Boolean(cert.certificatePath || cert.verifyLink));
}

function mapBadgeEntries(entries) {
  if (!Array.isArray(entries)) {
    return [];
  }

  return entries
    .filter(
      (badge) =>
        (badge?.name || badge?.title) &&
        (badge?.link || badge?.url || badge?.image || badge?.file)
    )
    .map((badge) => {
      const name = badge.name || badge.title;
      const resolvedImage = resolveBadgeImage(badge.image || badge.file || "");
      const link = (badge.link || badge.url || resolvedImage || "").trim();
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
    });
}

export function getCertificatesCatalog() {
  const professionalCertificates = sortByPriority(
    mapCertificateEntries(professionalData, "Professional", "professional")
  );
  const courseCertificates = sortByPriority(
    mapCertificateEntries(coursesData, "Course", "course")
  );
  const participationCertificates = sortByPriority(
    mapCertificateEntries(participationData, "Participation", "participation")
  );
  const badgeCertificates = sortByPriority(mapBadgeEntries(badgesData));

  const allCertificates = sortByPriority([
    ...professionalCertificates,
    ...courseCertificates,
    ...participationCertificates,
    ...badgeCertificates,
  ]);

  return {
    professionalCertificates,
    courseCertificates,
    participationCertificates,
    badgeCertificates,
    allCertificates,
  };
}
