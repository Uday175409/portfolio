import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import { BsEye, BsMortarboard } from "react-icons/bs";

function AcademicCard(props) {
  const [show, setShow] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <>
      <article className="studio-card">
        <div
          className="studio-card__media studio-card__media--clickable"
          onClick={() => setShow(true)}
        >
          {props.image && !imageError ? (
            <img
              src={props.image}
              alt={props.title}
              loading="lazy"
              width="640"
              height="400"
              className="studio-card__img"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="badge-placeholder">
              <BsMortarboard
                className="badge-placeholder__icon"
                aria-hidden="true"
              />
              <span>Result image</span>
            </div>
          )}
          <div className="studio-card__overlay">
            <BsEye size={20} aria-hidden="true" />
            <span>View marksheet</span>
          </div>
        </div>

        <div className="studio-card__body">
          <div className="academic-card__header">
            <h3 className="studio-card__title">{props.title}</h3>
            <span className="studio-chip studio-chip--emerald">
              {props.year}
            </span>
          </div>

          <p className="studio-card__desc">{props.description}</p>

          <div className="studio-card__footer">
            <div className="academic-score">
              <span className="academic-score__label">{props.scoreType}</span>
              <span className="academic-score__value">{props.score}</span>
            </div>

            <div className="studio-card__actions">
              <button
                type="button"
                onClick={() => setShow(true)}
                className="btn-studio btn-studio--compact"
              >
                <BsEye size={14} aria-hidden="true" />
                <span>Inspect result</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      <Modal show={show} onHide={() => setShow(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{props.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          {props.image && !imageError ? (
            <img
              src={props.image}
              alt={props.title}
              className="modal-result-image"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="empty-state">
              <p>Result image is not available.</p>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default AcademicCard;
