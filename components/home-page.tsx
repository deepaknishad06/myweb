import Link from "next/link";
import { ExperienceRuntime } from "@/components/experience-runtime";
import { ContactForm } from "@/components/contact-form";
import { SiteHeader } from "@/components/site-header";
import { brand, projects } from "@/lib/brand-config";
import { education, experience, services, skillGroups } from "@/lib/content";

const steps = [
  { number: "01", name: "Understand", detail: "Get clear on the people, goals and real problem." },
  { number: "02", name: "Plan", detail: "Break the idea into a practical, focused approach." },
  {
    number: "03",
    name: "Build",
    detail: "Develop the product with clean code and useful feedback.",
  },
  {
    number: "04",
    name: "Refine",
    detail: "Test the details and make the experience work smoothly.",
  },
];

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <div className="section-label">
      <span>{number} / 08</span>
      <span className="section-label-line" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const contents = (
    <>
      <div
        className="project-image"
        style={{
          backgroundImage: `radial-gradient(circle at 72% 28%, ${project.accent}88, transparent 30%), linear-gradient(135deg, ${project.accent}55, #080a10 76%)`,
        }}
        aria-hidden="true"
      >
        <span className="project-image-wordmark">{project.shortName}</span>
        <span className="project-image-caption">{project.category}</span>
      </div>
      <div className="project-meta">
        <span>{project.category}</span>
        <span>{project.externalUrl ? "Live website" : "Product overview"}</span>
      </div>
      <h3>
        {project.name}
        <span aria-hidden="true"> ↗</span>
      </h3>
      <p>{project.description}</p>
    </>
  );

  return project.externalUrl ? (
    <a
      className={`project-card project-card-${index + 1}`}
      href={project.externalUrl}
      key={project.slug}
      target="_blank"
      rel="noreferrer"
      aria-label={`Visit ${project.name} website (opens in a new tab)`}
    >
      {contents}
    </a>
  ) : (
    <Link
      className={`project-card project-card-${index + 1}`}
      href={`/work/${project.slug}`}
      key={project.slug}
      aria-label={`View ${project.name} project overview`}
    >
      {contents}
    </Link>
  );
}

export function HomePage() {
  return (
    <>
      <ExperienceRuntime />
      <SiteHeader />
      <main id="main">
        <section className="hero section-dark" id="top" aria-labelledby="hero-title">
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow hero-kicker">
              <span className="status-dot" /> {brand.brandLine} · {brand.role}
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
              <a className="button button-light" href="#work">
                View My Projects <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#contact">
                Contact Me <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="/Deepak-Nishad-Resume.txt" download>
                Download Resume <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>FULL STACK WEB DEVELOPMENT</span>
            <span>
              SCROLL TO EXPLORE <span className="scroll-arrow">↓</span>
            </span>
            <span>PUNJAB, INDIA</span>
          </div>
          <div className="hero-scroll-line" aria-hidden="true">
            <span />
          </div>
        </section>

        <section className="manifesto section-space" id="about" aria-labelledby="about-title">
          <div className="section-shell manifesto-grid">
            <SectionLabel number="01">About me</SectionLabel>
            <div className="manifesto-copy">
              <h2 id="about-title">
                I build useful digital products
                <br />
                <span>for the real world.</span>
              </h2>
              <p>
                I&apos;m Deepak Nishad, a MERN Stack Developer who loves building modern web
                applications and software that people actually use.
              </p>
              <p>
                I started with frontend development and grew into backend work, databases, API
                integration and full-stack applications. Today I build responsive websites, business
                management systems, CRM platforms and SaaS products.
              </p>
              <p>
                I enjoy real-world projects, exploring new technologies and turning complex ideas
                into functional digital products. Whether it is a clean business website or a
                multi-module platform, I focus on clean code, performance and a smooth user
                experience.
              </p>
            </div>
            <div className="manifesto-aside">
              <span className="eyebrow">MERN STACK DEVELOPER</span>
              <strong>
                Practical
                <br />
                by nature.
              </strong>
              <span className="mono-note">IDEAS INTO WORKING PRODUCTS.</span>
            </div>
          </div>
        </section>

        <section className="stack section-space" id="skills" aria-labelledby="skills-title">
          <div className="section-shell stack-shell">
            <SectionLabel number="02">My skills</SectionLabel>
            <div className="stack-content">
              <div>
                <p className="eyebrow">TOOLS FOR THE WHOLE BUILD</p>
                <h2 id="skills-title">
                  From first
                  <br />
                  <span>screen to database.</span>
                </h2>
                <p className="stack-copy">
                  The tools and technologies I use to design, build and ship complete web
                  applications.
                </p>
              </div>
              <div className="skill-group-list">
                {skillGroups.map((group) => (
                  <div className="skill-group" key={group.area}>
                    <h3>{group.area}</h3>
                    <div className="skill-pills">
                      {group.tools.map((tool) => (
                        <span className="tech-pill" key={tool}>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="process section-space"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-shell">
            <SectionLabel number="03">Experience & education</SectionLabel>
            <div className="section-heading-row">
              <h2 id="experience-title">
                Learning by
                <br />
                <span className="muted-heading">building real things.</span>
              </h2>
            </div>
            <div className="experience-grid">
              <article className="experience-card">
                <p className="eyebrow">PROFESSIONAL EXPERIENCE · {experience.duration}</p>
                <h3>{experience.role}</h3>
                <p className="experience-company">{experience.company}</p>
                <p>{experience.introduction}</p>
                <ul>
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
              <article className="experience-card education-card">
                <p className="eyebrow">EDUCATION · {education.years}</p>
                <h3>{education.degree}</h3>
                <p className="experience-company">{education.institution}</p>
                <p>{education.affiliation}</p>
                <span className="education-mark" aria-hidden="true">
                  BCA
                </span>
              </article>
            </div>
          </div>
        </section>

        <section className="work section-space" id="work" aria-labelledby="work-title">
          <div className="section-shell">
            <SectionLabel number="04">Featured projects</SectionLabel>
            <div className="section-heading-row work-heading">
              <h2 id="work-title">
                SaaS, business tools
                <br />
                <span className="muted-heading">and live websites.</span>
              </h2>
              <Link className="arrow-link" href="/work">
                View all projects <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <p className="section-intro">
              A mix of SaaS products, business software and live client websites.
            </p>
            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.slug} />
              ))}
            </div>
          </div>
        </section>

        <section className="services section-space" id="services" aria-labelledby="services-title">
          <div className="section-shell">
            <SectionLabel number="05">What I do</SectionLabel>
            <div className="section-heading-row">
              <h2 id="services-title">
                Web solutions built
                <br />
                <span className="muted-heading">around your needs.</span>
              </h2>
              <p>Practical development for websites, business software and connected products.</p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => (
                <Link
                  className="service-card"
                  href={`/services/${service.slug}`}
                  key={service.slug}
                >
                  <div className="service-card-top">
                    <span className="mono-note">{String(index + 1).padStart(2, "0")}</span>
                    <span className="service-symbol" aria-hidden="true">
                      {["⌘", "◌", "▣", "◎", "✳", "↗", "⌖"][index]}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.intro}</p>
                  <span className="service-card-mark" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="process section-space" id="process" aria-labelledby="process-title">
          <div className="section-shell">
            <SectionLabel number="06">How I work</SectionLabel>
            <div className="section-heading-row">
              <h2 id="process-title">
                Clear steps.
                <br />
                <span className="muted-heading">Useful outcomes.</span>
              </h2>
              <p>From understanding the idea to testing the finished experience.</p>
            </div>
            <ol className="process-list">
              {steps.map((step) => (
                <li className="process-step" key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <h3>{step.name}</h3>
                  <p>{step.detail}</p>
                  <span className="process-cross" aria-hidden="true">
                    +
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact section-space" id="contact" aria-labelledby="contact-title">
          <div className="section-shell">
            <SectionLabel number="07">Let&apos;s connect</SectionLabel>
            <div className="contact-grid">
              <div className="contact-intro">
                <p className="eyebrow">
                  <span className="status-dot" /> OPEN TO PROJECTS AND COLLABORATIONS
                </p>
                <h2 id="contact-title">
                  Have a project
                  <br />
                  <span>in mind?</span>
                </h2>
                <p>
                  Whether you need a business website, a CRM, a SaaS product or an API integration,
                  I&apos;m open to new projects, collaborations and opportunities. Tell me about
                  your idea and let&apos;s build something great together.
                </p>
                <a className="contact-email" href={`mailto:${brand.email}`}>
                  {brand.email} <span aria-hidden="true">↗</span>
                </a>
                <div className="contact-socials">
                  <a href={brand.phone ? `tel:${brand.phone}` : undefined}>{brand.phone}</a>
                  <a href={brand.whatsapp} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                  <a href={brand.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={brand.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </div>
                <span className="mono-note">{brand.location}</span>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-top">
          <a className="brand-lockup" href="#top">
            <span className="brand-mark">D.</span>
            <span>
              Perfect web dev<small>BY DEEPAK NISHAD</small>
            </span>
          </a>
          <span className="footer-note">BUILDING USEFUL DIGITAL PRODUCTS.</span>
          <a className="back-top" href="#top">
            Back to the top ↑
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Deepak Nishad. All Rights Reserved.</span>
          <nav aria-label="Portfolio and legal links">
            <Link href="/about">About</Link>
            <Link href="/work">Projects</Link>
            <Link href="/blog">Notes</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <a href={brand.github} target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
        </div>
      </footer>
    </>
  );
}
