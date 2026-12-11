import React from "react";
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import ProjectCard from "../Projects/ProjectCards";
import projectsData from "../../data/projects.json";
import { resolveProjectAsset } from "../../utils/assetResolver";

function ProjectsPreview() {
  const featuredProjects = projectsData.filter((project) => project.featured);
  const leadProject = featuredProjects[0];
  const secondaryProjects = featuredProjects.slice(1);

  return (
    <section className="page-section--sand">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Featured projects</h2>
            <p className="section-header__lead" style={{ marginTop: "var(--space-sm)" }}>
              Full-stack platforms, sandboxed compiler microservices, and
              data-driven applications.
            </p>
          </div>
          <Link to="/project" className="btn-studio btn-studio--primary">
            <span>View all {projectsData.length} projects</span>
            <BsArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {leadProject && (
          <div style={{ marginBottom: "var(--gap-grid)" }}>
            <ProjectCard
              imgPath={resolveProjectAsset(leadProject.image)}
              isBlog={leadProject.isBlog}
              title={leadProject.title}
              description={leadProject.description}
              ghLink={leadProject.ghLink}
              demoLink={leadProject.demoLink}
              stack={leadProject.stack}
              horizontal
            />
          </div>
        )}

        <div className="card-grid-2">
          {secondaryProjects.map((project) => (
            <ProjectCard
              key={project.id}
              imgPath={resolveProjectAsset(project.image)}
              isBlog={project.isBlog}
              title={project.title}
              description={project.description}
              ghLink={project.ghLink}
              demoLink={project.demoLink}
              stack={project.stack}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsPreview;
