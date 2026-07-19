import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { experiences } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section className="section experience-section" id="experience">
      <div className="shell">
        <Reveal>
          <SectionHeading eyebrow="03 / Experience" title="Where I&apos;ve built, learned, and scaled." />
        </Reveal>
        <div className="timeline">
          {experiences.map((experience, index) => (
            <Reveal className="timeline-item" key={experience.company} delay={index * 0.06}>
              <div className="timeline-marker" aria-hidden="true">
                <span />
              </div>
              <article className="experience-card">
                <div className="experience-card-header">
                  <div className={`experience-logo ${experience.company.toLowerCase().replaceAll(" ", "-")}`}>
                    {experience.company === "Amazon" ? "amazon" : experience.company.slice(0, 1)}
                  </div>
                  <div>
                    <h3>{experience.role} — {experience.company}</h3>
                    <p>{experience.period} · {experience.location}</p>
                  </div>
                </div>
                <ul>
                  {experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
