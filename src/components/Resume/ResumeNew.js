import React, { useState, useEffect, useRef } from "react";
import { BsDownload } from "react-icons/bs";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import pdf from "../../Assets/CV_CHAUHAN UDAY_LJIET.pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const frameRef = useRef(null);
  const [pdfWidth, setPdfWidth] = useState(820);

  useEffect(() => {
    const updateWidth = () => {
      if (!frameRef.current) return;
      const available = frameRef.current.clientWidth - 48;
      setPdfWidth(Math.max(280, Math.min(available, 860)));
    };

    updateWidth();

    let observer;
    if (typeof ResizeObserver !== "undefined" && frameRef.current) {
      observer = new ResizeObserver(updateWidth);
      observer.observe(frameRef.current);
    }
    window.addEventListener("resize", updateWidth, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  return (
    <section className="page-section">
      <div className="container">
        <div className="resume-toolbar">
          <div>
            <h1 style={{ marginBottom: "var(--space-xs)" }}>Resume</h1>
            <p className="section-header__lead">
              Updated curriculum vitae for Data Engineering and Full Stack
              Development roles.
            </p>
          </div>
          <div className="resume-toolbar__actions">
            <a
              href={pdf}
              download="CV_CHAUHAN_UDAY_LJIET.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio btn-studio--primary"
            >
              <BsDownload size={16} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        <div className="resume-frame" ref={frameRef}>
          <Document
            file={pdf}
            loading={<p className="resume-status">Loading curriculum vitae…</p>}
            error={
              <p className="resume-status">
                Unable to preview PDF inline. Use Download CV above to open it.
              </p>
            }
            className="resume-document"
          >
            <Page
              pageNumber={1}
              width={pdfWidth}
              renderTextLayer={false}
              renderAnnotationLayer={false}
            />
          </Document>
        </div>
      </div>
    </section>
  );
}

export default ResumeNew;
