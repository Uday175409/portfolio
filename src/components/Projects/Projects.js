import React, { useState } from "react";
import ProjectCard from "./ProjectCards";
import projectsData from "../../data/projects.json";
import { resolveProjectAsset } from "../../utils/assetResolver";

const CATEGORIES = ["All", "Full Stack", "Systems & AI", "Frontend"];

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  const hasLeadRow = selectedCategory === "All" && visibleProjects.length === 7;
  const leadProject = hasLeadRow ? visibleProjects[0] : null;
  const gridProjects = hasLeadRow ? visibleProjects.slice(1) : visibleProjects;

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header">
          <div>
            <h1>Recent works</h1>
            <p
              className="section-header__lead"
              style={{ marginTop: "var(--space-sm)" }}
            >
              Full-stack platforms, compiler microservices, AI integrations, and
              frontend interfaces I have built.
            </p>
          </div>
        </div>

        <div className="filter-toolbar">
          <div
            className="filter-toolbar__tabs"
            role="tablist"
            aria-label="Project categories"
          >
            {CATEGORIES.map((category) => {
              const count =
                category === "All"
                  ? projectsData.length
                  : projectsData.filter((p) => p.category === category).length;
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`btn-studio btn-studio--tab${
                    isActive ? " btn-studio--tab-active" : ""
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {leadProject && (
          <div style={{ marginBottom: "var(--gap-grid)" }}>
            <ProjectCard
              key={leadProject.id}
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

        <div
          key={selectedCategory}
          className={gridProjects.length === 2 ? "card-grid-2" : "card-grid-3"}
        >
          {gridProjects.map((project, index) => (
            <div
              key={project.id}
              className="motion-enter"
              style={{ animationDelay: `${Math.min(index, 5) * 45}ms` }}
            >
              <ProjectCard
                imgPath={resolveProjectAsset(project.image)}
                isBlog={project.isBlog}
                title={project.title}
                description={project.description}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
                stack={project.stack}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
