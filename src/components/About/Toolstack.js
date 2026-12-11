import React from "react";
import { getSkillIcon } from "../../utils/skillIcons";
import skillsData from "../../data/skills.json";

function Toolstack() {
  return (
    <div className="skill-grid">
      {skillsData.tools.map((tool, index) => {
        const IconComponent = getSkillIcon(tool.icon);
        return (
          <div
            className="skill-tile motion-enter"
            style={{ animationDelay: `${Math.min(index, 9) * 20}ms` }}
            key={tool.name}
          >
            <span className="skill-tile__icon">
              {IconComponent ? (
                <IconComponent size={18} aria-hidden="true" />
              ) : null}
            </span>
            <span>{tool.name}</span>
          </div>
        );
      })}
    </div>
  );
}

export default Toolstack;
