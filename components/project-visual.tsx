import type { Project } from "@/data/portfolio";

type ProjectVisualProps = Pick<Project, "accent" | "title" | "metric">;

export function ProjectVisual({ accent, title, metric }: ProjectVisualProps) {
  return (
    <div className={`project-visual ${accent}`} aria-label={`${title} product preview`}>
      <div className="visual-topbar"><span /><span /><span /></div>
      <div className="visual-grid">
        <div className="visual-sidebar">
          <i /><i /><i /><i />
        </div>
        <div className="visual-main">
          <div className="visual-label">{metric}</div>
          <div className="visual-chart">
            <span /><span /><span /><span /><span /><span />
          </div>
          <div className="visual-panels"><div /><div /></div>
        </div>
      </div>
    </div>
  );
}
