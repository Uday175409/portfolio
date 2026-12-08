import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { BsDownload, BsAward, BsBoxArrowUpRight, BsStarFill } from "react-icons/bs";
import { AiOutlineEye } from "react-icons/ai";

function CertificateCard(props) {
  const [imageError, setImageError] = useState(false);
  const isPdfOrFileCertificate =
    props.category === "Professional" ||
    props.category === "Course" ||
    props.category === "Participation";
  const isBadge = props.category === "Badge";

  return (
    <Card
      className={`project-card-view${
        props.featured ? " featured-certificate-card" : ""
      }`}
    >
      {isPdfOrFileCertificate && (
        <div
          className="certificate-preview"
          onClick={() => window.open(props.certificatePath, "_blank")}
        >
          {props.isImage ? (
            <img
              src={props.certificatePath}
              alt={props.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px 10px 0 0",
              }}
            />
          ) : (
            <iframe
              src={props.certificatePath}
              title={props.title}
              style={{
                width: "100%",
                height: "200px",
                border: "none",
                borderRadius: "10px 10px 0 0",
                pointerEvents: "none",
              }}
            />
          )}
          <div className="preview-overlay">
            <AiOutlineEye size={24} color="white" />
            <span>Click to view full certificate</span>
          </div>
        </div>
      )}

      {isBadge && (
        <div
          className="certificate-preview badge-preview-container"
          onClick={() =>
            window.open(props.badgeLink, "_blank", "noopener,noreferrer")
          }
        >
          {props.badgeImage && !imageError ? (
            <img
              src={props.badgeImage}
              alt={props.title}
              className="badge-preview-image"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="badge-icon-wrapper">
              <div className="badge-emblem-ring">
                <BsAward className="badge-emblem-icon" />
              </div>
              {props.issuer && (
                <span className="badge-issuer-pill">{props.issuer}</span>
              )}
            </div>
          )}
          <div className="preview-overlay">
            <BsBoxArrowUpRight size={22} color="white" />
            <span>Click to verify badge</span>
          </div>
        </div>
      )}

      <Card.Body className="d-flex flex-column">
        {props.featured && (
          <div className="certificate-highlight-wrapper">
            <span className="certificate-highlight-badge">
              <BsStarFill className="me-1" />
              {props.highlightLabel || "Featured Certification"}
            </span>
          </div>
        )}

        <Card.Title style={{ color: "#cd5ff8", fontSize: "1.3em" }}>
          {props.title}
        </Card.Title>
        <Card.Text style={{ textAlign: "justify", color: "white", flexGrow: 1 }}>
          {props.description}
        </Card.Text>

        {(props.issuer || props.date) && (
          <Card.Text className="certificate-meta">
            {props.issuer && <span>{props.issuer}</span>}
            {props.issuer && props.date && <span> • </span>}
            {props.date && <span>{props.date}</span>}
          </Card.Text>
        )}

        <Card.Text style={{ color: "#b83dba", fontSize: "0.9em" }}>
          <strong>Category:</strong> {props.category}
        </Card.Text>

        {isPdfOrFileCertificate && (
          <div className="certificate-buttons">
            <Button
              variant="primary"
              href={props.certificatePath}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginRight: "10px" }}
            >
              <AiOutlineEye /> &nbsp;
              View
            </Button>

            <Button
              variant="success"
              href={props.certificatePath}
              download={props.title}
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsDownload /> &nbsp;
              Download
            </Button>
          </div>
        )}

        {isBadge && (
          <div className="certificate-buttons">
            <Button
              variant="primary"
              href={props.badgeLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsBoxArrowUpRight /> &nbsp;
              View Badge
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default CertificateCard;
