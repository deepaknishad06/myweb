import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

const clientDir = resolve(process.cwd());
const distDir = resolve(clientDir, "dist");
const previewPort = 4173;

const projects = [
  ["whatsapp-bulk-messaging-saas", "WhatsApp Bulk Messaging SaaS"],
  ["company-crm-software", "Company CRM Software"],
  ["taraharson-agro", "Taraharson Agro"],
  ["prince-bus-service", "Prince Bus Service"],
  ["abdullah-hospital", "Abdullah Hospital"],
  ["kilkari-healthcare-centre", "Kilkari Healthcare Centre"],
  ["dreams-media", "Dreams Media"],
  ["digital-expertz", "Digital Expertz"],
];

const pages = [
  { route: "/", title: "Deepak Nishad | MERN Stack & Full Stack Web Developer", description: "MERN Stack developer in Punjab, India, building business websites, CRM systems and SaaS applications.", label: "MERN Stack Developer" },
  { route: "/about", title: "About Deepak Nishad", description: "Biography, education and full-stack development experience of Deepak Nishad.", label: "About" },
  { route: "/services", title: "Web Development Services", description: "Business websites, web apps, CRMs, SaaS products and API integrations.", label: "Services" },
  { route: "/work", title: "Selected Work", description: "Explore SaaS, CRM and live website projects by Deepak Nishad.", label: "Selected Work" },
  { route: "/contact", title: "Contact Deepak Nishad", description: "Start a business website, CRM, SaaS or API integration project.", label: "Contact" },
  { route: "/resume", title: "Deepak Nishad Resume", description: "Resume and experience of Deepak Nishad, MERN Stack and full-stack web developer.", label: "Resume" },
  { route: "/privacy", title: "Privacy Notice", description: "Privacy notice for the Deepak Nishad portfolio.", label: "Privacy" },
  ...projects.map(([slug, name]) => ({
    route: `/work/${slug}`,
    title: `${name} | Deepak Nishad`,
    description: `${name} project case study by Deepak Nishad.`,
    label: name,
  })),
];

async function reservePreviewPort() {
  return new Promise((resolvePort, reject) => {
    const probe = createServer();
    probe.once("error", reject);
    probe.listen(previewPort, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolvePort(port));
    });
  });
}

await reservePreviewPort();
const preview = spawn(
  process.execPath,
  [resolve(clientDir, "node_modules/vite/bin/vite.js"), "preview", "--host", "127.0.0.1", "--port", String(previewPort), "--strictPort"],
  { cwd: clientDir, stdio: "ignore", shell: false },
);

try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    await new Promise((resolveReady) => setTimeout(resolveReady, 250));
    try {
      const response = await fetch(`http://127.0.0.1:${previewPort}/`);
      if (response.ok) {
        ready = true;
        break;
      }
    } catch {}
  }
  if (!ready) throw new Error("Vite preview did not start.");

  const browser = await chromium.launch({ headless: true });
  const ogContext = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  const ogPage = await ogContext.newPage();
  for (const pageInfo of pages) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${previewPort}${pageInfo.route}`, {
      waitUntil: "networkidle",
      timeout: 30_000,
    });
    await page.locator("h1").first().waitFor({ timeout: 10_000 });
    await page.waitForTimeout(300);

    let html = await page.content();
    const canonical = `https://deepaknishad.com${pageInfo.route}`;
    const ogName = pageInfo.route === "/"
      ? "home.png"
      : `${pageInfo.route.slice(1).replaceAll("/", "-")}.png`;
    const ogImage = `https://deepaknishad.com/og/${ogName}`;
    const breadcrumbItems = [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://deepaknishad.com/" },
    ];
    if (pageInfo.route !== "/") {
      breadcrumbItems.push({
        "@type": "ListItem",
        position: 2,
        name: pageInfo.label,
        item: canonical,
      });
    }

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": "https://deepaknishad.com/#person",
          name: "Deepak Nishad",
          url: "https://deepaknishad.com/",
          jobTitle: "MERN Stack Developer",
          address: {
            "@type": "PostalAddress",
            addressRegion: "Punjab",
            addressCountry: "IN",
          },
          sameAs: [
            "https://github.com/deepaknishad06",
            "https://www.linkedin.com/in/deepak-nishad-2423b8354/",
          ],
        },
        {
          "@type": "WebSite",
          "@id": "https://deepaknishad.com/#website",
          url: "https://deepaknishad.com/",
          name: "Perfect web dev, by Deepak Nishad",
          publisher: { "@id": "https://deepaknishad.com/#person" },
        },
        {
          "@type": "ProfessionalService",
          "@id": "https://deepaknishad.com/#professional-service",
          name: "Perfect web dev",
          url: "https://deepaknishad.com/",
          areaServed: "Punjab, India",
          founder: { "@id": "https://deepaknishad.com/#person" },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbItems,
        },
        {
          "@type": "CreativeWork",
          name: pageInfo.title,
          description: pageInfo.description,
          url: canonical,
          creator: { "@id": "https://deepaknishad.com/#person" },
        },
      ],
    };

    html = html.replace(/<title>.*?<\/title>/s, `<title>${pageInfo.title}</title>`);
    html = html.replace(
      /<meta name="description"[^>]*>/,
      `<meta name="description" content="${pageInfo.description}" />`,
    );
    html = html.replace(
      /<link rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${canonical}" />`,
    );
    html = html.replace(
      /<meta property="og:title"[^>]*>/,
      `<meta property="og:title" content="${pageInfo.title}" />`,
    );
    html = html.replace(
      /<meta property="og:description"[^>]*>/,
      `<meta property="og:description" content="${pageInfo.description}" />`,
    );
    html = html.replace(
      /<meta property="og:url"[^>]*>/,
      `<meta property="og:url" content="${canonical}" />`,
    );
    html = html.replace(
      /<meta property="og:image"[^>]*>/,
      `<meta property="og:image" content="${ogImage}" /><meta property="og:image:type" content="image/png" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />`,
    );
    html = html.replace(
      /<meta name="twitter:image"[^>]*>/,
      `<meta name="twitter:image" content="${ogImage}" />`,
    );
    html = html.replace(
      "</head>",
      `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script></head>`,
    );

    const routeDir = pageInfo.route === "/"
      ? distDir
      : resolve(distDir, pageInfo.route.slice(1));
    await mkdir(routeDir, { recursive: true });
    await writeFile(resolve(routeDir, "index.html"), `<!doctype html>\n${html}`, "utf8");

    await mkdir(resolve(distDir, "og"), { recursive: true });
    await ogPage.setContent(`
      <html><body style="margin:0;width:1200px;height:630px;background:#05060a;color:#e6e8ef;font-family:Arial,sans-serif">
      <div style="position:absolute;inset:0;background:radial-gradient(circle at 82% 45%,rgba(59,130,246,.36),transparent 28%),linear-gradient(135deg,#05060a,#101426)"></div>
      <div style="position:absolute;left:82px;top:72px;width:54px;height:54px;border:1px solid #93b4ff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700">D.</div>
      <div style="position:absolute;left:82px;bottom:82px">
        <div style="font-size:22px;color:#93b4ff;letter-spacing:4px;text-transform:uppercase">${pageInfo.label}</div>
        <div style="margin-top:22px;font-size:58px;font-weight:700;letter-spacing:-3px;line-height:1.02">Deepak Nishad</div>
      </div>
      </body></html>
    `);
    await ogPage.screenshot({ path: resolve(distDir, "og", ogName), type: "png" });
    await context.close();
  }

  await ogContext.close();
  await browser.close();

  const ogDir = resolve(distDir, "og");
  const ogFiles = (await import("node:fs/promises")).readdir
    ? await (await import("node:fs/promises")).readdir(ogDir)
    : [];
  for (const fileName of ogFiles) {
    if (!fileName.endsWith(".png")) continue;
    const bytes = await readFile(resolve(ogDir, fileName));
    const signature = bytes.subarray(0, 8).toString("hex");
    if (signature !== "89504e470d0a1a0a") {
      throw new Error(`OG file is not PNG: ${fileName}`);
    }
  }
} finally {
  preview.kill("SIGTERM");
}
