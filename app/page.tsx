import { Header } from "@/components/header";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SiteFooter } from "@/components/sections/site-footer";
import { TechCarouselSection } from "@/components/sections/tech-carousel-section";

export default function Home() {
  return (
    <main id="top">
      <Header />
      <HeroSection />
      <AboutSection />
      <TechCarouselSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
