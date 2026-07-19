import type { CSSProperties } from "react";
import { FaAws, FaPython, FaReact } from "react-icons/fa";
import {
  SiApachekafka,
  SiDjango,
  SiDocker,
  SiFastapi,
  SiKubernetes,
  SiNextdotjs,
  SiPostgresql,
  SiRedis,
  SiTypescript,
} from "react-icons/si";
import { Reveal } from "@/components/reveal";

const technologies = [
  { name: "Python", icon: FaPython, color: "#3776ab" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "React", icon: FaReact, color: "#61dafb" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  { name: "Django", icon: SiDjango, color: "#44b78b" },
  { name: "AWS", icon: FaAws, color: "#ff9900" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Kubernetes", icon: SiKubernetes, color: "#326ce5" },
  { name: "Kafka", icon: SiApachekafka, color: "#ffffff" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "Redis", icon: SiRedis, color: "#ff4438" },
];

export function TechCarouselSection() {
  return (
    <section className="section tech-carousel-section" id="technologies">
      <div className="shell">
        <Reveal>
          <h2>Technologies I use</h2>
        </Reveal>
        <Reveal className="tech-carousel-stage" delay={0.12}>
          <div className="tech-gallery" aria-label="Technologies I use">
            {technologies.map((technology, index) => {
              const TechnologyIcon = technology.icon;

              return (
                <span
                  aria-label={technology.name}
                  className="tech-carousel-item"
                  key={technology.name}
                  style={{ "--i": index + 1, "--tech-color": technology.color } as CSSProperties}
                >
                  <TechnologyIcon />
                </span>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
