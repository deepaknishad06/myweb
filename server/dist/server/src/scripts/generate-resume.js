import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { brand } from "../../../shared/src/brand.js";
import { profile } from "../../../shared/src/profile.js";
import { projects } from "../../../shared/src/projects.js";
import { services } from "../../../shared/src/services.js";
const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(scriptDirectory, "../../../client/public/Deepak-Nishad-Resume.pdf");
const document = await PDFDocument.create();
const regular = await document.embedFont(StandardFonts.Helvetica);
const bold = await document.embedFont(StandardFonts.HelveticaBold);
const ink = rgb(0.08, 0.1, 0.16);
const muted = rgb(0.34, 0.39, 0.48);
const accent = rgb(0.19, 0.37, 0.76);
const pageWidth = 595.28;
const pageHeight = 841.89;
const margin = 48;
const pages = [];
let page;
let cursorY;
const portfolioProjects = projects;
function addPage() {
    page = document.addPage([pageWidth, pageHeight]);
    pages.push(page);
    cursorY = pageHeight - margin;
}
function ensureRoom(height) {
    if (cursorY - height < margin + 18)
        addPage();
}
function addText(text, size = 9, font = regular, color = ink, leading = size + 4) {
    const maxWidth = pageWidth - margin * 2;
    const lines = [];
    let line = "";
    for (const word of text.split(/\s+/)) {
        const candidate = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(candidate, size) > maxWidth && line) {
            lines.push(line);
            line = word;
        }
        else {
            line = candidate;
        }
    }
    if (line)
        lines.push(line);
    for (const item of lines) {
        ensureRoom(leading);
        page.drawText(item, { x: margin, y: cursorY, size, font, color });
        cursorY -= leading;
    }
}
function addSection(title) {
    ensureRoom(28);
    cursorY -= 7;
    page.drawText(title.toUpperCase(), { x: margin, y: cursorY, size: 9, font: bold, color: accent });
    cursorY -= 7;
    page.drawLine({
        start: { x: margin, y: cursorY },
        end: { x: pageWidth - margin, y: cursorY },
        thickness: 0.6,
        color: rgb(0.82, 0.85, 0.9),
    });
    cursorY -= 14;
}
addPage();
page.drawText(brand.name, { x: margin, y: cursorY, size: 27, font: bold, color: ink });
cursorY -= 23;
addText(brand.role, 10, regular, muted, 15);
addText(`${brand.location}  |  ${brand.email}  |  ${brand.phone}`, 8.5, regular, muted, 13);
addText(`${brand.github}  |  ${brand.linkedin}  |  ${brand.website}`, 8, regular, accent, 12);
addSection("Profile");
profile.about.forEach((paragraph) => addText(paragraph, 9, regular, ink, 13));
addSection("Skills");
profile.skills.forEach((group) => {
    addText(`${group.area}: ${group.tools.join(", ")}`, 8.7, regular, ink, 12);
});
addSection("Professional experience");
addText(`${profile.experience.role} | ${profile.experience.company} | ${profile.experience.duration}`, 10, bold, ink, 14);
addText(profile.experience.summary, 9, regular, muted, 13);
profile.experience.details.forEach((detail) => addText(`- ${detail}`, 8.7, regular, ink, 12));
addSection("Education");
addText(profile.education.degree, 10, bold, ink, 14);
addText(`${profile.education.institution}, ${profile.education.affiliation} Batch ${profile.education.batch}.`, 9, regular, muted, 13);
addSection("Featured projects");
portfolioProjects.forEach((project) => {
    addText(`${project.name} | ${project.category}`, 9.2, bold, ink, 12);
    addText(project.description, 8.4, regular, muted, 11);
    if (project.visitUrl)
        addText(project.visitUrl, 8, regular, accent, 11);
});
addSection("Services");
services.forEach((service) => addText(`${service.title}: ${service.description}`, 8.3, regular, ink, 11));
pages.forEach((pdfPage, index) => {
    pdfPage.drawText(`${brand.name}  |  ${index + 1} / ${pages.length}`, {
        x: margin,
        y: 25,
        size: 7.5,
        font: regular,
        color: muted,
    });
});
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, await document.save());
console.info(`Generated ${outputPath}`);
