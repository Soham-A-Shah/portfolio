import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function EducationSection() {
  return (
    <section className="section education-section" id="education">
      <div className="shell education-grid">
        <Reveal><SectionHeading eyebrow="04 / Education" title="A strong foundation in computer science." /></Reveal>
        <Reveal className="education-card" delay={0.1}>
          <span className="education-year">2023 — 2025</span>
          <h3>Master of Science in Computer Science</h3>
          <p>Binghamton University, State University of New York</p>
          <div className="education-line" />
          <span className="education-year">2017 — 2021</span>
          <h3>Bachelor of Engineering in Computer Engineering</h3>
          <p>University of Mumbai</p>
        </Reveal>
      </div>
    </section>
  );
}
