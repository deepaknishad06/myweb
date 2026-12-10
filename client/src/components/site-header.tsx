import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Sun, Moon, Menu, X, CodeXml, BriefcaseBusiness } from "lucide-react";
import { brand } from "@shared/brand";
import { useSiteStore } from "@/store/site-store";

const links = [
  { label: "About", anchor: "#about", route: "/about" },
  { label: "Work", anchor: "#work", route: "/work" },
  { label: "Services", anchor: "#services", route: "/services" },
  { label: "Resume", anchor: "#experience", route: "/resume" },
  { label: "Contact", anchor: "#contact", route: "/contact" },
];

export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#top");
  const menuOpen = useSiteStore((state) => state.menuOpen);
  const setMenuOpen = useSiteStore((state) => state.setMenuOpen);
  const theme = useSiteStore((state) => state.theme);
  const setTheme = useSiteStore((state) => state.setTheme);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const mobileMenu = useRef<HTMLDivElement>(null);
  const isHome = window.location.pathname === "/";
  const getLinkHref = (link: (typeof links)[number]) => isHome ? link.anchor : link.route;

  useEffect(() => {
    let previousY = window.scrollY;
    const updateVisibility = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);
      if (Math.abs(currentY - previousY) > 4) {
        setHidden(
          window.matchMedia("(min-width: 1024px)").matches &&
            currentY > 120 &&
            currentY > previousY,
        );
        previousY = currentY;
      }
    };
    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = links
      .map((link) => document.querySelector<HTMLElement>(link.anchor))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
        if (current) setActiveSection(`#${current.target.id}`);
      },
      { rootMargin: "-18% 0px -67% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const body = document.body;
    const scrollY = window.scrollY;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    };
    const inertTargets = [
      document.querySelector<HTMLElement>("#main"),
      document.querySelector<HTMLElement>(".site-footer"),
      document.querySelector<HTMLElement>(".sound-toggle"),
      document.querySelector<HTMLElement>(".terminal-launch"),
    ].filter((element): element is HTMLElement => element !== null);
    const previousInert = inertTargets.map((element) => element.inert);

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    body.style.paddingRight = `${Math.max(0, window.innerWidth - document.documentElement.clientWidth)}px`;
    inertTargets.forEach((element) => {
      element.inert = true;
    });

    const focusableElements = () => [
      ...(menuToggle.current ? [menuToggle.current] : []),
      ...(mobileMenu.current
        ? Array.from(mobileMenu.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
        : []),
    ];
    const focusTimer = window.setTimeout(() => {
      mobileMenu.current?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });
    }, 250);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = focusableElements();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeIndex = focusable.indexOf(document.activeElement as HTMLElement);
      if (event.shiftKey && activeIndex <= 0) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (activeIndex === focusable.length - 1 || activeIndex < 0)) {
        event.preventDefault();
        first?.focus();
      }
    };
    const onPopState = () => setMenuOpen(false);
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      setMenuOpen(false);
      window.setTimeout(() => document.querySelector<HTMLElement>(".desktop-nav a")?.focus(), 0);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    breakpoint.addEventListener("change", onBreakpointChange);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
      breakpoint.removeEventListener("change", onBreakpointChange);
      Object.assign(body.style, previousBodyStyles);
      inertTargets.forEach((element, index) => {
        element.inert = previousInert[index];
      });
      window.scrollTo(0, scrollY);
      window.requestAnimationFrame(() => menuToggle.current?.focus());
    };
  }, [menuOpen, setMenuOpen]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("perfect-theme", nextTheme);
    setTheme(nextTheme);
  };
  const navigateFromMenu = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    if (href.startsWith("/")) {
      window.location.assign(href);
      return;
    }
    window.history.pushState(null, "", href);
    setMenuOpen(false);
    const target = document.querySelector<HTMLElement>(href);
    window.setTimeout(() => {
      target?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    }, 0);
  };

  return (
    <header className={`site-header${hidden && !menuOpen ? " is-hidden" : ""}${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand-lockup" href="#top" aria-label="Deepak Nishad, home">
        <span className="brand-mark">D.</span>
        <span>
          Perfect web dev
          <small>BY DEEPAK NISHAD</small>
        </span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <a href={getLinkHref(link)} key={link.label} aria-current={isHome && activeSection === link.anchor ? "location" : (!isHome && window.location.pathname === link.route ? "page" : undefined)}>
            {link.label}
          </a>
        ))}
      </nav>
      <button
        className="icon-button theme-toggle"
        type="button"
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        aria-pressed={theme === "light"}
        onClick={toggleTheme}
      >
        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </button>
      <a className="header-cta" href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
      <button
        ref={menuToggle}
        className="icon-button menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <div
        ref={mobileMenu}
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        id="mobile-menu"
        role="dialog"
        aria-label="Site navigation"
        aria-modal="true"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) setMenuOpen(false);
        }}
      >
        <div className="mobile-menu-panel">
          <nav aria-label="Mobile navigation">
            {links.map((link, index) => (
              <a
                href={getLinkHref(link)}
                key={link.label}
                aria-current={isHome && activeSection === link.anchor ? "location" : (!isHome && window.location.pathname === link.route ? "page" : undefined)}
                style={{ animationDelay: `${index * 45}ms` }}
                onClick={(event) => navigateFromMenu(event, getLinkHref(link))}
              >
                <span>0{index + 1}</span>{link.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
          <div className="mobile-menu-bottom">
            <div className="mobile-menu-socials">
              <a href={brand.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <CodeXml aria-hidden="true" />GitHub
              </a>
              <a href={brand.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <BriefcaseBusiness aria-hidden="true" />LinkedIn
              </a>
              <a href={brand.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
            <a className="mobile-menu-email" href={`mailto:${brand.email}`}>{brand.email}</a>
            <a className="mobile-menu-cta" href="#contact" onClick={(event) => navigateFromMenu(event, "#contact")}>
              Contact Me <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
