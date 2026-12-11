import React, { useState } from "react";
import {
  BsDownload,
  BsAward,
  BsBoxArrowUpRight,
  BsStarFill,
  BsEye,
} from "react-icons/bs";

function CertificateCard(props) {
  const [imageError, setImageError] = useState(false);
  const isPdfOrFileCertificate =
    props.category === "Professional" ||
    props.category === "Course" ||
    props.category === "Participation";
  const isBadge = props.category === "Badge";
  const primaryDocumentUrl = props.certificatePath || props.verifyLink;

  const openDocument = () => {
    if (isPdfOrFileCertificate && primaryDocumentUrl) {
      window.open(primaryDocumentUrl, "_blank", "noopener,noreferrer");
    } else if (isBadge && props.badgeLink) {
      window.open(props.badgeLink, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <article
      className={`studio-card${
        props.featured ? " studio-card--featured" : ""
      }`}
    >
      {isPdfOrFileCertificate && (
        <div
          className="studio-card__media studio-card__media--clickable"
          onClick={openDocument}
        >
          {props.certificatePath ? (
            props.isImage ? (
              <img
                src={props.certificatePath}
                alt={props.title}
                loading="lazy"
                width="640"
                height="400"
                className="studio-card__img"
              />
            ) : (
              <iframe
                src={props.certificatePath}
                title={props.title}
                className="studio-card__iframe"
              />
            )
          ) : (
            <div className="badge-placeholder">
              <BsAward
                className="badge-placeholder__icon"
                aria-hidden="true"
              />
              {props.issuer && (
                <span className="studio-chip studio-chip--emerald">
                  {props.issuer}
                </span>
              )}
            </div>
          )}
          <div className="studio-card__overlay">
            <BsEye size={20} aria-hidden="true" />
            <span>Open full certificate</span>
          </div>
        </div>
      )}

      {isBadge && (
        <div
          className="studio-card__media studio-card__media--contain studio-card__media--clickable"
          onClick={openDocument}
        >
          {props.badgeImage && !imageError ? (
            <img
              src={props.badgeImage}
              alt={props.title}
              loading="lazy"
              width="240"
              height="240"
              className="studio-card__img"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="badge-placeholder">
              <BsAward
                className="badge-placeholder__icon"
                aria-hidden="true"
              />
              {props.issuer && (
                <span className="studio-chip studio-chip--emerald">
                  {props.issuer}
                </span>
              )}
            </div>
          )}
          <div className="studio-card__overlay">
            <BsBoxArrowUpRight size={18} aria-hidden="true" />
            <span>View badge</span>
          </div>
        </div>
      )}

      <div className="studio-card__body">
        <div className="chip-row chip-row--single">
          <span className="studio-chip studio-chip--emerald">
            {props.category}
          </span>
          {props.featured && (
            <span className="studio-chip studio-chip--warm">
              <BsStarFill size={11} aria-hidden="true" />
              <span>{props.highlightLabel || "Featured Certification"}</span>
            </span>
          )}
        </div>

        <h3 className="studio-card__title studio-card__title--uniform">
          {props.title}
        </h3>
        <p className="studio-card__desc studio-card__desc--clamped">
          {props.description}
        </p>

        <div className="studio-card__footer">
          {(props.issuer || props.date) && (
            <div className="studio-card__meta-row">
              {props.issuer && (
                <span className="studio-card__meta-text">{props.issuer}</span>
              )}
              {props.date && (
                <span className="studio-card__meta-text">{props.date}</span>
              )}
            </div>
          )}

          {isPdfOrFileCertificate && (
            <div className="studio-card__actions">
              {props.certificatePath && (
                <>
                  <a
                    href={props.certificatePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-studio btn-studio--compact btn-studio--primary"
                  >
                    <BsEye size={14} aria-hidden="true" />
                    <span>View</span>
                  </a>

                  <a
                    href={props.certificatePath}
                    download={props.title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-studio btn-studio--compact"
                  >
                    <BsDownload size={14} aria-hidden="true" />
                    <span>Download</span>
                  </a>
                </>
              )}

              {props.verifyLink && (
                <a
                  href={props.verifyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-studio btn-studio--compact${
                    props.certificatePath ? "" : " btn-studio--primary"
                  }`}
                >
                  <BsBoxArrowUpRight size={13} aria-hidden="true" />
                  <span>Verify</span>
                </a>
              )}
            </div>
          )}

          {isBadge && (
            <div className="studio-card__actions">
              <a
                href={props.badgeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-studio btn-studio--compact btn-studio--primary"
              >
                <BsBoxArrowUpRight size={13} aria-hidden="true" />
                <span>View badge</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default CertificateCard;
