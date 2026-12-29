import type { Project } from "@/content/projects";

export function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <figure className="project-visual">
        <img src={project.image.src} alt={project.image.alt} />
      </figure>
    );
  }

  if (project.visual === "flagship") {
    return (
      <div className="project-visual flagship-panel">
        <p className="kicker">Request path</p>
        <div className="pipeline">
          <span>Voice or text</span>
          <span>Structured request and validation</span>
          <span>Conversation state</span>
          <span>Confirm, then existing SalesGO actions</span>
          <span>Planner reply and spoken output</span>
        </div>
        <p className="note">
          Screenshot needed: sanitized Ask me anything conversation and
          confirmation panel.
        </p>
      </div>
    );
  }

  return (
    <div className="project-visual placeholder">
      <strong>{project.shortName}</strong>
      <span>
        Visual placeholder. A sanitized product screenshot is still needed
        before this panel can show the real interface.
      </span>
    </div>
  );
}
