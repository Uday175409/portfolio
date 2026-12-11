import React from "react";
import GitHubCalendar from "react-github-calendar";
import profile from "../../data/profile.json";

const CALENDAR_THEME = {
  level0: "var(--gh-0)",
  level1: "var(--gh-1)",
  level2: "var(--gh-2)",
  level3: "var(--gh-3)",
  level4: "var(--gh-4)",
};

function Github() {
  return (
    <div>
      <h2 style={{ marginBottom: "var(--space-lg)" }}>Days I code</h2>
      <div className="github-panel">
        <GitHubCalendar
          username={profile.githubUsername}
          blockSize={14}
          blockMargin={5}
          fontSize={14}
          theme={CALENDAR_THEME}
        />
      </div>
    </div>
  );
}

export default Github;
