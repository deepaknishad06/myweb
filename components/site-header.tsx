"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { brand } from "@/lib/brand-config";
import { useSiteStore } from "@/store/site-store";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const theme = useSiteStore((state) => state.theme);
  const setTheme = useSiteStore((state) => state.setTheme);

  useEffect(() => {
    let previousY = window.scrollY;
    const update = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 32);
      setHidden(currentY > 120 && currentY > previousY + 2);
      if (currentY < 60 || currentY < previousY - 2) setHidden(false);
      previousY = currentY;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("perfect-theme");
    const initialTheme = storedTheme === "light" ? "light" : "dark";
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
    document.body.dataset.theme = initialTheme;
  }, [setTheme]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("menu-is-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("menu-is-open");
    };
  }, [menuOpen]);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${hidden && !menuOpen ? " is-hidden" : ""}`}
    >
      <Link className="brand-lockup" href="/" aria-label="Deepak Nishad home">
        <span className="brand-mark">D.</span>
        <span>
          Perfect web dev<small>BY DEEPAK NISHAD</small>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {brand.navigation.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <button
        className="theme-toggle"
        type="button"
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        aria-pressed={theme === "light"}
        onClick={() => {
          const nextTheme = theme === "dark" ? "light" : "dark";
          setTheme(nextTheme);
          document.documentElement.dataset.theme = nextTheme;
          document.body.dataset.theme = nextTheme;
          window.localStorage.setItem("perfect-theme", nextTheme);
        }}
      >
        <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
      </button>
      <a className="header-cta" href="#contact">
        Let&apos;s talk <span aria-hidden="true">↗</span>
      </a>
      <button
        className={`menu-toggle${menuOpen ? " is-active" : ""}`}
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <div
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {brand.navigation.map((item, index) => (
            <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}</span>
              {item.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
          <Link href="/work" onClick={() => setMenuOpen(false)}>
            <span>05</span>All work<span aria-hidden="true">↗</span>
          </Link>
        </nav>
        <p>BUILDING USEFUL DIGITAL PRODUCTS.</p>
      </div>
    </header>
  );
}
