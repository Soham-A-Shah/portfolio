import { IconArrowUpRight } from "@tabler/icons-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section className="section projects-section" id="projects">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Selected projects"
            title="AI products shaped into useful systems."
            description="Selected builds across retrieval, multimodal intelligence, and knowledge graph interfaces."
          />
        </Reveal>
        <div className="project-grid">
          {projects.map((project, index) => {
            const links = [
              { label: "View Details", href: project.detailsHref },
              { label: "GitHub", href: project.githubHref },
              { label: "Live Demo", href: project.demoHref },
            ].filter((link) => link.href);

            return (
              <Reveal className="project-card" key={project.title} delay={index * 0.06}>
                <div className="project-copy">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  {links.length > 0 && (
                    <div className="project-links">
                      {links.map((link) => (
                        <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                          {link.label} <IconArrowUpRight size={16} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
