import { lazy } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, CodeXml, MapPin } from "lucide-react";
import { brand, profile, services } from "@shared/index";
import { useSiteStore } from "@/store/site-store";
import { DeferredContent } from "@/components/deferred-content";

const ProjectGallery = lazy(() =>
  import("@/components/project-gallery").then((module) => ({
    default: module.ProjectGallery,
  })),
);
const ContactForm = lazy(() =>
  import("@/components/contact-form").then((module) => ({
    default: module.ContactForm,
  })),
);

function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span>{index} / 07</span><i aria-hidden="true" />{eyebrow}</p>
      <div className="section-heading-row">
        <h2>{title}<br /><span>{accent}</span></h2>
        {description && <p className="section-heading-description">{description}</p>}
      </div>
    </div>
  );
}

export function HomePage() {
  const contactActivity = useSiteStore((state) => state.contactActivity);
  const burstSignal = useSiteStore((state) => state.burstSignal);
  const beginSkillDrag = useSiteStore((state) => state.beginSkillDrag);
  const releaseSkillDrag = useSiteStore((state) => state.releaseSkillDrag);
  const revealOnEnter = window.innerWidth >= 1024 &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? { opacity: 0, y: 12 }
    : false;

  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow hero-kicker">
            <span className="status-dot" /> {brand.line} · {brand.role}
          </p>
          <h1 id="hero-title">
            I build web apps that are
            <br />
            <span className="gradient-text">fast, scalable and easy to use.</span>
          </h1>
          <p className="hero-subtitle">
            From business websites to CRM platforms and WhatsApp SaaS products, I turn ideas into
            working digital solutions with modern technologies, clean code and practical
            problem-solving.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              View My Projects <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="button button-quiet" href="#contact">
              Contact Me <ArrowDown size={14} aria-hidden="true" />
            </a>
            <a className="button button-quiet" href="/Deepak-Nishad-Resume.pdf" download>
              Download Resume <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>FULL STACK WEB DEVELOPMENT</span>
          <a href="#about">SCROLL TO EXPLORE <ArrowDown size={12} aria-hidden="true" /></a>
          <span>PUNJAB, INDIA</span>
        </div>
      </section>
      <section className="section-shell about-section" id="about" aria-labelledby="about-heading">
        <SectionHeading index="01" eyebrow="About me" title="Modern applications." accent="Made for real people." />
        <div className="about-copy-grid">
          <div className="about-copy">
            <h2 id="about-heading" className="sr-only">About Deepak Nishad</h2>
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="about-orbit-card" aria-hidden="true">
            <span className="orbit-symbol orbit-symbol-one">{`{ }`}</span>
            <span className="orbit-symbol orbit-symbol-two">&lt;/&gt;</span>
            <span className="orbit-symbol orbit-symbol-three">=&gt;</span>
            <div className="about-core"><span>D.</span></div>
            <span className="about-core-caption">FRONTEND → FULL STACK</span>
          </div>
        </div>
      </section>

      <section className="skills-section" id="skills" aria-labelledby="skills-heading">
        <div className="section-shell">
          <SectionHeading
            index="02"
            eyebrow="My skills"
            title="From interface"
            accent="to database."
            description="The tools and technologies I use to design, build and ship complete web applications."
          />
          <h2 id="skills-heading" className="sr-only">Skills and technologies</h2>
          <div className="skills-layout">
            <div className="skills-list">
              {profile.skills.map((group, groupIndex) => (
                <div className="skill-group" key={group.area}>
                  <span className="skill-group-number">0{groupIndex + 1}</span>
                  <h3>{group.area}</h3>
                  <div className="skill-tags">
                    {group.tools.map((tool, toolIndex) => (
                      <motion.button
                        type="button"
                        key={tool}
                        className="skill-tag"
                        aria-label={`Drag ${tool} into the 3D skills scene, or press Enter to throw it`}
                        onPointerDown={() => beginSkillDrag(tool)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            beginSkillDrag(tool);
                          }
                        }}
                        onKeyUp={(event) => {
                          if (event.key === "Enter" || event.key === " ") releaseSkillDrag(true);
                        }}
                        onClick={(event) => {
                          if (event.detail === 0) {
                            beginSkillDrag(tool);
                            releaseSkillDrag(true);
                          }
                        }}
                        initial={revealOnEnter}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: toolIndex * 0.035 }}
                      >
                        {tool}
                      </motion.button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="skill-playground" aria-label="Interactive technology constellation">
              <span className="skill-constellation-ring" aria-hidden="true" />
              <span className="skill-constellation-core" aria-hidden="true">MERN</span>
              {["HTML5", "React.js", "Node.js", "MongoDB", "TypeScript", "Express.js"].map((item, index) => (
                <span className={`skill-float skill-float-${index + 1}`} key={item}>{item}</span>
              ))}
              <span className="skill-playground-note">TECH STACK · 01—05</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell experience-section" id="experience">
        <SectionHeading index="03" eyebrow="Professional experience" title="Hands-on learning." accent="Real development tasks." />
        <div className="timeline">
          <article className="timeline-card">
            <span className="timeline-marker" aria-hidden="true" />
            <div className="timeline-date">6 MONTHS</div>
            <div className="timeline-copy">
              <p className="eyebrow">{profile.experience.role}</p>
              <h3>{profile.experience.company}</h3>
              <p>{profile.experience.summary}</p>
              <ul>{profile.experience.details.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </article>
          <article className="timeline-card education-card">
            <span className="timeline-marker" aria-hidden="true" />
            <div className="timeline-date">2023 TO 2026</div>
            <div className="timeline-copy">
              <p className="eyebrow">Education</p>
              <h3>{profile.education.degree}</h3>
              <p>{profile.education.institution}</p>
              <p>{profile.education.affiliation} Batch {profile.education.batch}.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="projects-section" id="work">
        <div className="section-shell">
          <SectionHeading
            index="04"
            eyebrow="Featured projects"
            title="SaaS, business software"
            accent="and live websites."
            description="A mix of SaaS products, business software and live client websites."
          />
          <DeferredContent minHeight="500px" className="projects-gallery-deferred">
            <ProjectGallery />
          </DeferredContent>
        </div>
      </section>

      <section className="section-shell services-section" id="services">
        <SectionHeading
          index="05"
          eyebrow="What I do"
          title="Web solutions built"
          accent="around your needs."
          description="Web solutions built around what your business actually needs."
        />
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              className="service-card"
              key={service.slug}
              initial={
                window.innerWidth >= 1024 &&
                !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? { opacity: 0, y: 18 }
                  : false
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (index % 3) * 0.08 }}
              whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className="service-card-index">0{index + 1}</span>
              <span className="service-card-icon" aria-hidden="true">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" aria-label={`Discuss ${service.title}`}>Discuss this service <ArrowUpRight size={14} aria-hidden="true" /></a>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell contact-shell">
          <SectionHeading
            index="06"
            eyebrow="Let's connect"
            title="Have a project"
            accent="in mind?"
          />
          <div className="contact-layout">
            <div className="contact-copy">
              <p>{profile.contact}</p>
              <div className="contact-detail"><MapPin size={15} aria-hidden="true" />{brand.location}</div>
              <a className="contact-email" href={`mailto:${brand.email}`}>{brand.email}<ArrowUpRight size={15} aria-hidden="true" /></a>
              <a className="contact-phone" href={`tel:${brand.phone}`}>{brand.phone}</a>
              <div className="social-links">
                <a href={brand.github} target="_blank" rel="noreferrer"><CodeXml size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
                <a href={brand.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
                <a className="whatsapp-link" href={brand.whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a>
              </div>
            </div>
            <DeferredContent minHeight="430px" className="contact-form-deferred">
              <ContactForm />
            </DeferredContent>
          </div>
          <div className="contact-response" aria-live="polite">
            {contactActivity > 0 && <span className="typing-state">MESSAGE IN PROGRESS <i /></span>}
            {burstSignal > 0 && <span className="send-confirmation">Thanks — your message is on its way.</span>}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#top"><span className="brand-mark">D.</span>{brand.line}</a>
        <span>© 2026 Deepak Nishad. All Rights Reserved.</span>
        <a href="#top">Back to top <ArrowDown className="back-top-icon" size={13} aria-hidden="true" /></a>
        <div className="footer-responsive-details">
          <div className="footer-responsive-brand">
            <a className="footer-brand" href="#top"><span className="brand-mark">D.</span>{brand.line}</a>
            <p>{brand.role}</p>
          </div>
          <nav className="footer-link-group" aria-label="Footer navigation">
            <h2>Explore</h2>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#work">Projects</a>
            <a href="#services">Services</a>
          </nav>
          <nav className="footer-link-group" aria-label="Footer services">
            <h2>Services</h2>
            {services.map((service) => (
              <a href="#services" key={service.slug}>{service.title}</a>
            ))}
          </nav>
          <address className="footer-link-group footer-contact-group">
            <h2>Contact</h2>
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            <a href={`tel:${brand.phone}`}>{brand.phone}</a>
            <span>{brand.location}</span>
            <div className="footer-social-links">
              <a href={brand.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <CodeXml size={17} aria-hidden="true" />GitHub
              </a>
              <a href={brand.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <BriefcaseBusiness size={17} aria-hidden="true" />LinkedIn
              </a>
              <a href={brand.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </address>
        </div>
      </footer>
    </>
  );
}
