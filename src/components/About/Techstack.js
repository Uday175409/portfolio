import React, { useState } from "react";
import { getSkillIcon } from "../../utils/skillIcons";
import skillsData from "../../data/skills.json";
import { resolveTechIconAsset } from "../../utils/assetResolver";

const GROUPS = [
  "All",
  "Languages & Frameworks",
  "Data Engineering & Platforms",
  "Data Science & Libraries",
  "Databases & BI",
];

function SkillIcon({ icon, name }) {
  if (icon && icon.startsWith("svg:")) {
    const src = resolveTechIconAsset(icon.slice(4));
    if (src) {
      return <img src={src} alt="" width="20" height="20" />;
    }
  }

  const IconComponent = getSkillIcon(icon);
  if (IconComponent) {
    return <IconComponent size={18} aria-hidden="true" />;
  }

  return <span aria-hidden="true">{name.slice(0, 2)}</span>;
}

function Techstack() {
  const [activeGroup, setActiveGroup] = useState("All");

  const visibleSkills =
    activeGroup === "All"
      ? skillsData.skillset
      : skillsData.skillset.filter((skill) => skill.group === activeGroup);

  return (
    <div>
      <div className="filter-toolbar">
        <div
          className="filter-toolbar__tabs"
          role="tablist"
          aria-label="Skill categories"
        >
          {GROUPS.map((group) => {
            const count =
              group === "All"
                ? skillsData.skillset.length
                : skillsData.skillset.filter((s) => s.group === group).length;
            const isActive = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveGroup(group)}
                className={`btn-studio btn-studio--tab${
                  isActive ? " btn-studio--tab-active" : ""
                }`}
              >
                {group} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div key={activeGroup} className="skill-grid">
        {visibleSkills.map((skill, index) => (
          <div
            className="skill-tile motion-enter"
            style={{ animationDelay: `${Math.min(index, 11) * 20}ms` }}
            key={skill.name}
          >
            <span className="skill-tile__icon">
              <SkillIcon icon={skill.icon} name={skill.name} />
            </span>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Techstack;
