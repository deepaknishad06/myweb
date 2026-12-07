import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

const phase = process.argv[2] ?? "after";
if (phase !== "before" && phase !== "after") {
  throw new Error("Pass either 'before' or 'after' to capture responsive results.");
}

const baseURL = process.env.BASE_URL ?? "http://127.0.0.1:5173";
const outputDirectory = resolve(process.cwd(), "..", "docs", "responsive-screenshots", phase);
const matrix = [
  { name: "320x640", width: 320, height: 640 },
  { name: "360x800", width: 360, height: 800 },
  { name: "390x844", width: 390, height: 844 },
  { name: "412x915", width: 412, height: 915 },
  { name: "430x932", width: 430, height: 932 },
  { name: "600x960", width: 600, height: 960 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "820x1180", width: 820, height: 1180 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "1180x820", width: 1180, height: 820 },
  { name: "1366x768", width: 1366, height: 768 },
  { name: "1920x1080", width: 1920, height: 1080 },
  { name: "landscape-844x390", width: 844, height: 390 },
  { name: "compact-360x640", width: 360, height: 640 },
];
const routes = ["/", "/work", "/admin", "/responsive-audit-not-found"];
const failures = [];
const results = [];

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch({ headless: true });

try {
  for (const viewport of matrix) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
      isMobile: viewport.width <= 1180,
      hasTouch: viewport.width <= 1180,
      reducedMotion: "no-preference",
    });
    const page = await context.newPage();
    const pageErrors = [];
    const consoleErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      const location = message.location().url;
      const expectedUnauthorized =
        /status of 401 \(Unauthorized\)/.test(message.text()) &&
        location.includes("/api/admin/");
      if (!expectedUnauthorized) consoleErrors.push(`${message.text()} (${location})`);
    });

    for (const route of routes) {
      await page.goto(new URL(route, baseURL).toString(), { waitUntil: "domcontentloaded" });
      if (route === "/admin") {
        await page.locator(".admin-page").waitFor();
      } else if (route === "/responsive-audit-not-found") {
        await page.locator(".not-found").waitFor();
      } else {
        await page.getByRole("heading", { name: /I build web apps that are/i }).waitFor();
      }

      const metrics = await page.evaluate(() => ({
        viewportWidth: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
        headerHeight: Math.round(document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0),
        heroHeadingVisible: (() => {
          const heading = document.querySelector(".hero h1");
          if (!heading) return false;
          const bounds = heading.getBoundingClientRect();
          return bounds.top >= 0 && bounds.bottom <= window.innerHeight;
        })(),
        heroSubtitleVisible: (() => {
          const subtitle = document.querySelector(".hero-subtitle");
          if (!subtitle) return false;
          const bounds = subtitle.getBoundingClientRect();
          return bounds.top >= 0 && bounds.bottom <= window.innerHeight;
        })(),
        heroActionsVisible: (() => {
          const actions = [...document.querySelectorAll(".hero-actions a")];
          return actions.length > 0 && actions.every((item) => {
            const bounds = item.getBoundingClientRect();
            return bounds.top >= 0 && bounds.bottom <= window.innerHeight;
          });
        })(),
        headerContactVisible: (() => {
          const contact = document.querySelector(".header-cta");
          return Boolean(contact && getComputedStyle(contact).display !== "none");
        })(),
      }));

      results.push({ route, viewport: viewport.name, ...metrics });
      if (metrics.documentWidth > viewport.width || metrics.bodyWidth > viewport.width) {
        failures.push(`${route} at ${viewport.name}: horizontal overflow (${metrics.documentWidth}/${metrics.bodyWidth}px).`);
      }
      if (pageErrors.length > 0) failures.push(`${route} at ${viewport.name}: ${pageErrors.join(" | ")}`);
      if (consoleErrors.length > 0) failures.push(`${route} at ${viewport.name}: console errors: ${consoleErrors.join(" | ")}`);

      if (route === "/") {
        await page.locator(".loader-curtain").waitFor({ state: "hidden", timeout: 5000 });
        await page.waitForTimeout(150);
        await page.screenshot({
          path: resolve(outputDirectory, `${viewport.name}.png`),
          fullPage: false,
        });
      }
      if (
        route === "/" &&
        phase === "after" &&
        ((viewport.width >= 320 && viewport.width <= 430) ||
          (viewport.width <= 1023 && viewport.height <= 500))
      ) {
        if (!metrics.heroHeadingVisible || !metrics.heroSubtitleVisible || !metrics.heroActionsVisible) {
          failures.push(`${viewport.name}: hero heading, subtext, or one or more CTAs are below the fold.`);
        }
      }
      if (route === "/" && phase === "after" && viewport.width <= 1023 && !metrics.headerContactVisible) {
        failures.push(`${viewport.name}: the compact header contact CTA is missing.`);
      }
    }

    await context.close();
  }

  if (phase === "after") {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await page.goto(baseURL, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: /I build web apps that are/i }).waitFor();
    const trigger = page.locator(".menu-toggle");
    await trigger.click();
    await page.waitForFunction(() => document.querySelector(".menu-toggle")?.getAttribute("aria-expanded") === "true");
    await page.waitForFunction(() => document.activeElement?.textContent?.includes("About"));
    const openState = await page.evaluate(() => ({
      expanded: document.querySelector(".menu-toggle")?.getAttribute("aria-expanded"),
      locked: getComputedStyle(document.body).position === "fixed" || getComputedStyle(document.body).overflow === "hidden",
      firstLinkFocused: document.activeElement?.textContent?.includes("About") ?? false,
      contactVisible: getComputedStyle(document.querySelector(".header-cta")).display !== "none",
      tapTarget: (() => {
        const bounds = document.querySelector(".menu-toggle").getBoundingClientRect();
        return bounds.width >= 44 && bounds.height >= 44;
      })(),
    }));
    if (
      !openState.expanded ||
      !openState.locked ||
      !openState.firstLinkFocused ||
      !openState.contactVisible ||
      !openState.tapTarget
    ) {
      failures.push(`Mobile menu open state is incomplete: ${JSON.stringify(openState)}.`);
    }
    await page.keyboard.press("Shift+Tab");
    const focusStayedInside = await page.evaluate(() => {
      const menuElement = document.querySelector("#mobile-menu");
      return menuElement?.contains(document.activeElement) ||
        document.activeElement === document.querySelector(".menu-toggle");
    });
    if (!focusStayedInside) failures.push("Mobile menu focus escaped on Shift+Tab.");

    await page.keyboard.press("Escape");
    await page.waitForFunction(() => document.activeElement === document.querySelector(".menu-toggle"));
    const closedState = await page.evaluate(() => ({
      expanded: document.querySelector(".menu-toggle")?.getAttribute("aria-expanded"),
      bodyPosition: document.body.style.position,
      returnedFocus: document.activeElement === document.querySelector(".menu-toggle"),
    }));
    if (closedState.expanded !== "false" || closedState.bodyPosition || !closedState.returnedFocus) {
      failures.push(`Escape did not close and restore focus cleanly: ${JSON.stringify(closedState)}.`);
    }

    await trigger.click();
    await page.locator("#mobile-menu nav a[href='#about']").click();
    await page.waitForFunction(() => document.querySelector(".menu-toggle")?.getAttribute("aria-expanded") === "false");
    if (!page.url().endsWith("#about")) failures.push("Selecting a menu anchor did not navigate to its section.");

    await trigger.click();
    await page.locator(".mobile-menu").click({ position: { x: 8, y: 120 } });
    await page.waitForFunction(() => document.querySelector(".menu-toggle")?.getAttribute("aria-expanded") === "false");

    await trigger.click();
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.waitForTimeout(100);
    const closedOnResize = await trigger.getAttribute("aria-expanded");
    if (closedOnResize !== "false") failures.push("The mobile menu did not close above its breakpoint.");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(baseURL, { waitUntil: "domcontentloaded" });
    await page.locator(".site-footer").scrollIntoViewIfNeeded();
    const footerState = await page.evaluate(() => {
      const footer = document.querySelector(".site-footer");
      const bounds = footer?.getBoundingClientRect();
      return {
        footerVisible: Boolean(bounds && bounds.top < window.innerHeight && bounds.bottom > 0),
        responsiveContent: Boolean(footer?.querySelector(".footer-responsive-details")),
        columns: footer?.querySelector(".footer-responsive-details")
          ? getComputedStyle(footer.querySelector(".footer-responsive-details")).gridTemplateColumns.split(" ").length
          : 0,
        shortLinks: [...(footer?.querySelectorAll(".footer-link-group a") ?? [])]
          .filter((link) => {
            const rect = link.getBoundingClientRect();
            return rect.width > 0 && (rect.width < 44 || rect.height < 44);
          })
          .map((link) => link.textContent?.trim()),
      };
    });
    if (
      !footerState.footerVisible ||
      !footerState.responsiveContent ||
      footerState.columns !== 1 ||
      footerState.shortLinks.length > 0
    ) {
      failures.push(`Responsive footer content is not visible: ${JSON.stringify(footerState)}.`);
    }
    for (const selector of ["#skills", "#work", "#services", "#contact"]) {
      await page.locator(selector).scrollIntoViewIfNeeded();
      await page.waitForTimeout(650);
    }
    const hiddenAnimatedText = await page
      .locator(".skill-tag, .project-card, .service-card")
      .evaluateAll((elements) =>
        elements
          .filter((element) => Number(getComputedStyle(element).opacity) < 0.05)
          .map((element) => element.textContent?.trim().slice(0, 60)),
      );
    if (hiddenAnimatedText.length > 0) {
      failures.push(`Scroll reveals left content invisible: ${hiddenAnimatedText.join(" | ")}.`);
    }
    if (pageErrors.length > 0) failures.push(`Mobile interaction test: ${pageErrors.join(" | ")}`);
    await context.close();

    const reducedContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: "reduce",
    });
    const reducedPage = await reducedContext.newPage();
    await reducedPage.goto(baseURL, { waitUntil: "domcontentloaded" });
    await reducedPage.getByRole("heading", { name: /I build web apps that are/i }).waitFor();
    const reducedState = await reducedPage.evaluate(() => ({
      canvasCount: document.querySelectorAll(".experience-canvas canvas").length,
      headingOpacity: getComputedStyle(document.querySelector(".hero h1")).opacity,
      actionsOpacity: getComputedStyle(document.querySelector(".hero-actions")).opacity,
    }));
    if (
      reducedState.canvasCount > 0 ||
      Number(reducedState.headingOpacity) < 1 ||
      Number(reducedState.actionsOpacity) < 1
    ) {
      failures.push(`Reduced-motion fallback did not remain static and visible: ${JSON.stringify(reducedState)}.`);
    }
    await reducedContext.close();
  }
} finally {
  await browser.close();
}

await writeFile(
  resolve(outputDirectory, "matrix-results.json"),
  `${JSON.stringify({ phase, generatedAt: new Date().toISOString(), results, failures }, null, 2)}\n`,
  "utf8",
);
console.log(`Responsive ${phase} audit: ${results.length} route/viewport checks, ${failures.length} finding(s).`);
if (failures.length > 0) {
  console.error(failures.join("\n"));
  if (phase === "after") assert.fail(`${failures.length} responsive audit assertion(s) failed.`);
}
