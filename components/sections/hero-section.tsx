import {
  IconArrowDown,
  IconBrain,
  IconBrandPython,
  IconCode,
  IconCloudNetwork,
  IconDatabase,
  IconFileText,
  IconRocket,
  IconServer,
  IconSparkles,
} from "@tabler/icons-react";
import { Reveal } from "@/components/reveal";

const heroTiles = [
  {
    title: "AI / ML",
    tone: "violet",
    icons: (
      <>
        <IconBrandPython size={22} stroke={1.8} />
        <IconBrain size={22} stroke={1.8} />
        <IconSparkles size={22} stroke={1.8} />
      </>
    ),
  },
  {
    title: "LLM / GenAI",
    tone: "rose",
    icons: (
      <>
        <IconBrain size={22} stroke={1.8} />
        <IconBrandPython size={22} stroke={1.8} />
        <IconCode size={22} stroke={1.8} />
      </>
    ),
  },
  {
    title: "Data / Streaming",
    tone: "cyan",
    icons: (
      <>
        <IconCloudNetwork size={22} stroke={1.8} />
        <IconSparkles size={22} stroke={1.8} />
        <IconRocket size={22} stroke={1.8} />
      </>
    ),
  },
  {
    title: "Backend",
    tone: "green",
    icons: (
      <>
        <IconServer size={22} stroke={1.8} />
        <IconBrandPython size={22} stroke={1.8} />
        <IconCode size={22} stroke={1.8} />
      </>
    ),
  },
  {
    title: "Infra",
    tone: "orange",
    icons: (
      <>
        <IconCloudNetwork size={22} stroke={1.8} />
        <IconServer size={22} stroke={1.8} />
      </>
    ),
  },
  {
    title: "Databases",
    tone: "gold",
    icons: (
      <>
        <IconDatabase size={22} stroke={1.8} />
        <IconServer size={22} stroke={1.8} />
        <IconRocket size={22} stroke={1.8} />
      </>
    ),
  },
];

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stars" />
      <div className="hero-aurora" />
      <div className="hero-inner shell">
        <Reveal className="hero-copy">
          <span className="hero-kicker">Hello, I&apos;m</span>
          <h1 id="hero-title">
            <span>Soham Shah</span>
            Building <em>AI Systems</em>
            <br />
            That Scale <IconRocket className="hero-title-icon" size={50} stroke={1.7} />
          </h1>
          <p>
            Python full-stack engineer with 5+ years of experience building scalable
            APIs, microservices, real-time data pipelines, and cloud-native backend systems.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View Projects <IconArrowDown size={18} /></a>
            <a className="button secondary" href="#experience">Resume <IconFileText size={18} /></a>
          </div>
          <div className="hero-process" aria-label="How I build systems">
            <span>How I build systems</span>
            <strong>Research -&gt; Build -&gt; Deploy -&gt; <em>Scale</em></strong>
          </div>
        </Reveal>
        <Reveal className="hero-skill-grid" delay={0.15}>
          {heroTiles.map((tile) => (
            <div className={`hero-skill-card ${tile.tone}`} key={tile.title}>
              <div className="hero-skill-icons" aria-hidden="true">
                {tile.icons}
              </div>
              <span>{tile.title}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
