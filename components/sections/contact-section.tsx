import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";
import { Reveal } from "@/components/reveal";

export function ContactSection() {
  return (
    <section className="section shell" id="contact">
      <Reveal className="contact-card">
        <span className="eyebrow">05 / Contact</span>
        <h2>Let&apos;s build something<br /><em>great together.</em></h2>
        <p>I&apos;m open to software engineering opportunities, product collaborations, and conversations about backend, cloud, or AI systems.</p>
        <a className="button primary" href="mailto:soham.shah.tech@gmail.com">Start a conversation <IconMail size={18} /></a>
        <div className="contact-socials">
          <a href="https://www.linkedin.com/in/sohams1999" target="_blank" rel="noreferrer" aria-label="LinkedIn"><IconBrandLinkedin /></a>
          <a href="https://github.com/Soham-A-Shah/" target="_blank" rel="noreferrer" aria-label="GitHub"><IconBrandGithub /></a>
        </div>
      </Reveal>
    </section>
  );
}
