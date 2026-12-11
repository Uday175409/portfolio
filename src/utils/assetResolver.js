const certificatesContext = require.context(
  "../Assets/certificates",
  true,
  /\.(pdf|png|jpe?g|webp)$/i
);

const projectsContext = require.context(
  "../Assets/Projects",
  false,
  /\.(png|jpe?g|webp|svg)$/i
);

const academicContext = require.context(
  "../Assets/Academic",
  false,
  /\.(png|jpe?g|webp)$/i
);

const techIconsContext = require.context(
  "../Assets/TechIcons",
  false,
  /\.svg$/i
);

function resolveFromContext(context, prefixRegex, rawPath, fallbackFolder = "") {
  if (!rawPath || typeof rawPath !== "string") {
    return { assetUrl: null, isImage: false };
  }

  let normalized = rawPath.trim().replace(/\\/g, "/");
  normalized = normalized.replace(prefixRegex, "").replace(/^\.\//, "");
  const availableKeys = new Set(context.keys());

  let contextKey = `./${normalized}`;
  if (!availableKeys.has(contextKey) && fallbackFolder) {
    const fallbackKey = `./${fallbackFolder}/${normalized}`;
    if (availableKeys.has(fallbackKey)) {
      contextKey = fallbackKey;
    }
  }

  if (!availableKeys.has(contextKey)) {
    return { assetUrl: null, isImage: false };
  }

  return {
    assetUrl: context(contextKey),
    isImage: /\.(png|jpe?g|webp|svg)$/i.test(contextKey),
  };
}

export function resolveCertificateAsset(rawPath, fallbackFolder = "") {
  return resolveFromContext(
    certificatesContext,
    /^(?:src\/)?Assets\/certificates\//i,
    rawPath,
    fallbackFolder
  );
}

export function resolveBadgeImage(rawImage) {
  if (!rawImage || typeof rawImage !== "string") {
    return "";
  }
  const trimmed = rawImage.trim();
  if (/^(https?:\/\/|data:)/i.test(trimmed)) {
    return trimmed;
  }
  const resolved = resolveFromContext(
    certificatesContext,
    /^(?:src\/)?Assets\/certificates\//i,
    trimmed,
    "badge"
  );
  return resolved.assetUrl || "";
}

export function resolveProjectAsset(rawPath) {
  return resolveFromContext(
    projectsContext,
    /^(?:src\/)?Assets\/Projects\//i,
    rawPath
  ).assetUrl;
}

export function resolveAcademicAsset(rawPath) {
  return resolveFromContext(
    academicContext,
    /^(?:src\/)?Assets\/Academic\//i,
    rawPath
  ).assetUrl;
}

export function resolveTechIconAsset(rawPath) {
  return resolveFromContext(
    techIconsContext,
    /^(?:src\/)?Assets\/TechIcons\//i,
    rawPath
  ).assetUrl;
}
