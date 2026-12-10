import { Suspense, lazy, useEffect, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { AdminPanel } from "@/components/admin-panel";
import { HomePage } from "@/components/home-page";
import { LoaderCurtain } from "@/components/loader-curtain";
import { SiteHeader } from "@/components/site-header";
import { SiteStoreProvider } from "@/components/site-store-provider";
import { CustomCursor, HireTerminal, SoundToggle } from "@/components/world-controls";
import { projects } from "@shared/projects";
import { profile } from "@shared/profile";
import { brand } from "@shared/brand";

const ExperienceRuntime = lazy(() =>
  import("@/components/experience-runtime").then((module) => ({
    default: module.ExperienceRuntime,
  })),
);
const ContactForm = lazy(() =>
  import("@/components/contact-form").then((module) => ({
    default: module.ContactForm,
  })),
);

function RouteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="route-main">{children}</main>
      <footer className="route-footer">
        <a href="/">Deepak Nishad</a>
        <a href="/contact">Start a project</a>
      </footer>
    </>
  );
}

function NotFound() {
  return (
    <RouteShell>
      <article className="route-page route-page-narrow not-found">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1>This page wandered off the path.</h1>
        <a className="button button-primary" href="/">Back to home</a>
      </article>
    </RouteShell>
  );
}

function AppRoutes() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const updatePath = () => setPath(window.location.pathname);
    window.addEventListener("popstate", updatePath);
    return () => window.removeEventListener("popstate", updatePath);
  }, []);

  if (path === "/admin" || path.startsWith("/admin/")) {
    return <AdminPanel />;
  }

  if (path === "/about") {
    return (
      <RouteShell>
        <article className="route-page route-page-narrow">
          <p className="eyebrow">About / Deepak Nishad</p>
          <h1>Full-stack development, grounded in practical work.</h1>
          <div className="route-copy">
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <dl className="route-facts">
            <div><dt>Location</dt><dd>{brand.location}</dd></div>
            <div><dt>Education</dt><dd>{profile.education.degree}, {profile.education.institution}</dd></div>
            <div><dt>Experience</dt><dd>{profile.experience.role} at {profile.experience.company}, {profile.experience.duration}</dd></div>
          </dl>
        </article>
      </RouteShell>
    );
  }

  if (path === "/services") {
    return (
      <RouteShell>
        <article className="route-page">
          <p className="eyebrow">Services / 2026</p>
          <h1>Four ways I can help your business move.</h1>
          <div className="route-grid">
            {[
              ["Business websites", "Responsive websites for brands and local businesses.", "Who it is for: businesses that need a clear, credible web presence."],
              ["Web apps and CRMs", "Dashboards, lead workflows, reporting and customer management.", "Who it is for: teams that need better software around their daily work."],
              ["SaaS and API integrations", "Subscription workflows, WhatsApp Cloud API and third-party connections.", "Who it is for: product teams automating communication and operations."],
              ["Maintenance", "Updates, fixes and practical improvements to an existing application.", "Who it is for: businesses that need reliable ongoing support."],
            ].map(([title, description, audience], index) => (
              <article className="route-card" key={title}>
                <span>0{index + 1}</span>
                <h2>{title}</h2>
                <p>{description}</p>
                <p className="route-card-audience">{audience}</p>
              </article>
            ))}
          </div>
          <a className="button button-primary" href="/contact">Discuss a project</a>
        </article>
      </RouteShell>
    );
  }

  if (path === "/work" || path.startsWith("/work/")) {
    const slug = path.startsWith("/work/") ? path.slice("/work/".length) : null;
    const project = projects.find((item) => item.slug === slug);
    if (slug && !project) {
      return <NotFound />;
    }
    return (
      <RouteShell>
        <article className="route-page">
          {project ? (
            <>
              <p className="eyebrow">{project.category}</p>
              <h1>{project.name}</h1>
              <p className="route-lead">{project.description}</p>
              <div className="case-grid">
                <section><h2>Challenge</h2><p>Real project details, exact role, timeline and outcome are being prepared.</p></section>
                <section><h2>Approach</h2><p>{project.description}</p></section>
                <section><h2>Result</h2><p>Verified metrics and outcome details are pending.</p></section>
              </div>
              {"visitUrl" in project && project.visitUrl && (
                <a className="button button-primary" href={project.visitUrl} target="_blank" rel="noreferrer">Visit live site</a>
              )}
            </>
          ) : (
            <>
              <p className="eyebrow">Selected work</p>
              <h1>Web products built around real needs.</h1>
              <div className="route-grid route-project-grid">
                {projects.map((item) => (
                  <a className="route-card route-project-card" href={`/work/${item.slug}`} key={item.slug}>
                    <span>{item.category}</span>
                    <h2>{item.name}</h2>
                    <p>{item.description}</p>
                  </a>
                ))}
              </div>
            </>
          )}
        </article>
      </RouteShell>
    );
  }

  if (path === "/contact") {
    return (
      <RouteShell>
        <article className="route-page route-page-narrow">
          <p className="eyebrow">Start a project</p>
          <h1>Tell me what you need to build.</h1>
          <p className="route-lead">Email, WhatsApp or send the project details below.</p>
          <div className="route-contact-links">
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
            <a href={brand.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <div className="route-contact-form">
            <Suspense fallback={<p role="status">Loading contact form…</p>}>
              <ContactForm />
            </Suspense>
          </div>
        </article>
      </RouteShell>
    );
  }

  if (path === "/resume") {
    return (
      <RouteShell>
        <article className="route-page route-page-narrow">
          <p className="eyebrow">Resume</p>
          <h1>Deepak Nishad</h1>
          <p className="route-lead">{profile.experience.role} · {brand.location}</p>
          <a className="button button-primary" href="/Deepak-Nishad-Resume.pdf" download>Download PDF</a>
        </article>
      </RouteShell>
    );
  }

  if (path === "/privacy") {
    return (
      <RouteShell>
        <article className="route-page route-page-narrow">
          <p className="eyebrow">Privacy</p>
          <h1>Privacy notice</h1>
          <p className="route-lead">Contact details submitted through this portfolio are used only to respond to enquiries.</p>
        </article>
      </RouteShell>
    );
  }

  if (path !== "/" && path !== "/work" && path !== "/index.html") {
    return <NotFound />;
  }

  return (
    <>
      <Suspense fallback={<div className="experience-canvas"><div className="canvas-loading" /></div>}>
        <ExperienceRuntime />
      </Suspense>
      <SiteHeader />
      <SoundToggle />
      <HireTerminal />
      <CustomCursor />
      <main id="main"><HomePage /></main>
    </>
  );
}

export function App() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.href === window.location.href) return;
      if (link.hasAttribute("download") || link.target === "_blank") return;
      event.preventDefault();
      const navigate = () => window.location.assign(url.href);
      if ("startViewTransition" in document) {
        document.startViewTransition(navigate);
      } else {
        navigate();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    const path = window.location.pathname;
    const page = path === "/about"
      ? ["About Deepak Nishad", "Learn about Deepak Nishad, a MERN Stack and full-stack web developer in Punjab, India."]
      : path === "/services"
        ? ["Web Development Services", "Business websites, web apps, CRMs, SaaS products and API integrations by Deepak Nishad."]
        : path === "/work"
          ? ["Selected Work", "Explore SaaS, CRM and live website projects by Deepak Nishad."]
          : path.startsWith("/work/")
            ? [projects.find((item) => item.slug === path.slice("/work/".length))?.name ?? "Project", "Project case study and web development work by Deepak Nishad."]
            : path === "/contact"
              ? ["Contact Deepak Nishad", "Start a business website, CRM, SaaS or API integration project with Deepak Nishad."]
              : path === "/resume"
                ? ["Deepak Nishad Resume", "Resume and experience of Deepak Nishad, MERN Stack and full-stack web developer."]
                : path === "/privacy"
                  ? ["Privacy Notice", "Privacy notice for the Deepak Nishad portfolio."]
                  : ["Deepak Nishad | MERN Stack & Full Stack Web Developer", "MERN Stack developer in Punjab, India, building business websites, CRM systems and SaaS applications."];
    document.title = page[0];
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute.startsWith("property") ? "property" : "name", attribute.replace("property:", "").replace("name:", ""));
        document.head.appendChild(element);
      }
      element.setAttribute("content", value);
    };
    setMeta('meta[name="description"]', "name:description", page[1]);
    setMeta('meta[property="og:title"]', "property:og:title", page[0]);
    setMeta('meta[property="og:description"]', "property:og:description", page[1]);
    setMeta('meta[property="og:url"]', "property:og:url", `https://deepaknishad.com${path}`);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `https://deepaknishad.com${path}`;
  }, []);

  return (
    <SiteStoreProvider>
      <MotionConfig reducedMotion="user">
        <LoaderCurtain />
        <AppRoutes />
      </MotionConfig>
    </SiteStoreProvider>
  );
}
