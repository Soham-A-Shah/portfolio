import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skills } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section className="section shell" id="about">
      <Reveal>
        <SectionHeading eyebrow="01 / About" title="Engineering with purpose, not just complexity." />
      </Reveal>
      <div className="about-grid">
        <Reveal className="about-copy">
          <p className="lead">
            I&apos;m a Python full-stack engineer with deep experience in scalable backend
            systems, APIs, microservices, and cloud-native platforms.
          </p>
          <p>
            My work spans high-volume payment workflows, content ingestion and moderation
            pipelines, real-time data processing, developer-facing APIs, and modern backend
            systems that integrate AI capabilities. I focus on performance, reliability,
            developer experience, and systems teams can operate with confidence.
          </p>
        </Reveal>
        <Reveal className="about-stats" delay={0.1}>
          <div><strong>5+</strong><span>Years building software</span></div>
          <div><strong>40%</strong><span>Moderation latency reduced</span></div>
          <div><strong>28%</strong><span>API latency improved</span></div>
          <div><strong>35%</strong><span>Developer integration success improved</span></div>
        </Reveal>
      </div>
      <Reveal className="skills-strip">
        {skills.map((skill) => <span key={skill}>{skill}</span>)}
      </Reveal>
    </section>
  );
}
