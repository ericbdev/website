#!/usr/bin/env node
// Render a tailored CV and cover letter to PDF in the ericbdev.com style.
//
//   node .claude/skills/cv-cover-letter/render.mjs <application.json> [outDir]
//
// The shared profile is app/data/profile.json, which the website also reads.
// The application file names the position and overrides any field of it
// (see example-application.json). Contact details come from
// profile.local.json (git-ignored) or the CV_PHONE / CV_EMAIL env vars.
// Output: <outDir>/<Name> - Resume.pdf, <Name> - Cover Letter.pdf, plus the HTML.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../../..");
const read = (p) => fs.readFileSync(p, "utf8");
const readJson = (p) => JSON.parse(read(p));

const [appArg, outArg] = process.argv.slice(2);
if (!appArg) {
  console.error("usage: render.mjs <application.json> [outDir]");
  process.exit(1);
}
const appPath = path.resolve(appArg);
const outDir = path.resolve(outArg ?? path.join(repo, ".applications", path.basename(appPath, ".json")));
fs.mkdirSync(outDir, { recursive: true });

// --- data ------------------------------------------------------------------
// Shared with the website, so the CV and the site never disagree.
const profile = readJson(path.join(repo, "app/data/profile.json"));
const app = readJson(appPath);
const localPath = path.join(here, "profile.local.json");
const local = fs.existsSync(localPath) ? readJson(localPath) : {};
const contact = {
  phone: process.env.CV_PHONE ?? local.phone,
  email: process.env.CV_EMAIL ?? local.email,
};
if (!contact.phone || !contact.email) {
  console.warn("warning: no phone/email; copy profile.local.example.json to profile.local.json");
}
const cv = { ...profile, ...app.cv }; // the application may override any CV field

// The shared profile also feeds the website, so some entries are marked for
// one or the other: a link or bullet with `cv: false` is site-only, and a
// company with `cvCondensed: true` prints as one line under "Earlier roles".
const forCv = (items = []) => items.filter((i) => typeof i === "string" || i.cv !== false);
const text = (i) => (typeof i === "string" ? i : i.text);
const years = (period) => (period.match(/\d{4}/g) ?? []).map(Number);
const condensed = cv.experience.filter((c) => c.cvCondensed);
const earlierBlock =
  cv.earlier ??
  (condensed.length
    ? {
        period: `${Math.min(...condensed.flatMap((c) => years(c.period)))} – ${Math.max(...condensed.flatMap((c) => years(c.period)))}`,
        items: condensed.map((c) => `**${c.company}**, ${c.period}: ${c.roles.flatMap((r) => forCv(r.bullets).map(text)).join(" ")}`),
      }
    : null);
const fill = (s) => s.replaceAll("{company}", app.company ?? "").replaceAll("{role}", app.role ?? "");

// --- helpers ---------------------------------------------------------------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Minimal inline markdown: **bold** and [text](url).
const md = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/\[(.+?)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
const link = (l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`;
const dash = (items) => `<ul class="dash">${items.map((b) => `<li>${md(b)}</li>`).join("")}</ul>`;
const tags = (items, cls = "tags") => `<div class="${cls}">${items.map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</div>`;

function fontFaces() {
  const fonts = [
    ["Roboto", 400, "fontsource-roboto/files/roboto-latin-400-normal.woff2"],
    ["Roboto", 700, "fontsource-roboto/files/roboto-latin-700-normal.woff2"],
    ["Open Sans", 400, "fontsource-open-sans/files/open-sans-latin-400-normal.woff2"],
    ["Open Sans", 600, "fontsource-open-sans/files/open-sans-latin-600-normal.woff2"],
    ["Open Sans", 700, "fontsource-open-sans/files/open-sans-latin-700-normal.woff2"],
  ];
  return fonts
    .map(([family, weight, rel]) => {
      const data = fs.readFileSync(path.join(repo, "node_modules", rel)).toString("base64");
      return `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff2;base64,${data}) format("woff2")}`;
    })
    .join("\n");
}

function logo() {
  // Reuse the site's logotype so the PDFs never drift from the website.
  const src = read(path.join(repo, "app/components/Logo/LogoFull.tsx"));
  const paths = [...src.matchAll(/\sd="([^"]+)"/g)].map((m) => `<path fill="currentColor" d="${m[1]}"/>`);
  return `<svg viewBox="0 0 370 120" xmlns="http://www.w3.org/2000/svg">${paths.join("")}</svg>`;
}

const head = (title, extraCss = "") => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>${fontFaces()}\n${read(path.join(here, "style.css"))}\n${extraCss}</style></head>`;

function masthead({ withProfiles }) {
  const line1 = [esc(cv.location), contact.phone && esc(contact.phone), contact.email && `<a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>`].filter(Boolean);
  const cvLinks = forCv(cv.links);
  const links = withProfiles ? cvLinks : cvLinks.slice(0, 1);
  const line2 = links.map(link);
  const lines = withProfiles
    ? `<div class="contact">${line1.map((x) => `<span>${x}</span>`).join("")}</div><div class="contact" style="margin-top:2px">${line2.join("")}</div>`
    : `<div class="contact">${[...line1, ...line2].map((x) => `<span>${x}</span>`).join("")}</div>`;
  return `<header class="masthead"><div><h1>${esc(cv.name)}</h1><div class="headline">${esc(app.headline ?? cv.headline)}</div>${lines}</div><div class="logo">${logo()}</div></header>`;
}

// --- CV --------------------------------------------------------------------
function resumeHtml() {
  const skills = cv.skills.map((g) => `<dt>${esc(g.label)}</dt><dd>${g.items.map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</dd>`).join("");
  const experience = cv.experience
    .filter((c) => !c.cvCondensed)
    .map(
      (c) => `<div class="company"><h3>${esc(c.company)}</h3><span class="when">${esc(c.period)}</span></div>
<div class="roles">${c.roles
        .map((r) => `<div class="role"><div class="role-head"><strong>${esc(r.title)}</strong><span class="when">${esc(r.period)}</span></div>${dash(forCv(r.bullets).map(text))}</div>`)
        .join("")}</div>`,
    )
    .join("");
  const earlier = earlierBlock
    ? `<div class="company" style="margin-top:6px"><h3>Earlier roles</h3><span class="when">${esc(earlierBlock.period)}</span></div><div class="roles"><ul class="dash earlier">${earlierBlock.items.map((i) => `<li>${md(i)}</li>`).join("")}</ul></div>`
    : "";
  const projects = (cv.projects ?? [])
    .map((p) => {
      const name = p.href ? `<a href="${esc(p.href)}">${esc(p.name)}</a>` : esc(p.name);
      const meta = p.metaHref || p.href ? `<a class="when" href="${esc(p.metaHref ?? p.href)}">${esc(p.meta ?? "")}</a>` : `<span class="when">${esc(p.meta ?? "")}</span>`;
      return `<div class="project"><div class="project-head"><h3>${name}</h3>${meta}</div><p>${md(p.intro)}</p>${p.bullets ? dash(p.bullets) : ""}${p.tags ? tags(p.tags) : ""}</div>`;
    })
    .join("");
  return `${head(`${cv.name} — Resume`)}<body>
${masthead({ withProfiles: true })}
<section><h2>Summary</h2><p>${md(app.summary ?? cv.summary ?? [cv.valueStatement, cv.approach].filter(Boolean).join(" "))}</p></section>
<section><h2>Skills</h2><dl class="skills">${skills}</dl></section>
<section><h2>Experience</h2>${experience}${earlier}</section>
${projects ? `<section><h2>Projects</h2>${projects}</section>` : ""}
<section><h2>Education</h2><div class="role-head"><strong>${esc(cv.education.title)}</strong><span class="when">${esc(cv.education.where)}</span></div></section>
</body></html>`;
}

// --- Cover letter ----------------------------------------------------------
function coverHtml() {
  if (!app.cover?.length) return null;
  const re = [app.company, app.role].filter(Boolean).map(esc).join(" · ");
  return `${head(`${cv.name} — Cover Letter`, "@page{margin:0.75in 0.85in}")}<body class="cover">
${masthead({ withProfiles: false })}
${re ? `<div class="re">${re}</div>` : ""}
<div class="letter">
<p>${md(fill(app.greeting ?? "Dear {company} hiring team,"))}</p>
${app.cover.map((p) => `<p>${md(fill(p))}</p>`).join("\n")}
<div class="signoff">${esc(app.signoff ?? "Thank you for your time,")}<div class="signature">${esc(cv.name)}</div><div class="signature-rule"></div></div>
</div></body></html>`;
}

// --- render ----------------------------------------------------------------
function loadPlaywright() {
  for (const base of [repo, process.cwd(), here]) {
    try {
      return createRequire(path.join(base, "noop.js"))("playwright");
    } catch {}
  }
  try {
    return createRequire(import.meta.url)("playwright");
  } catch {
    console.error("Playwright not found. Install it (npm i -g playwright && npx playwright install chromium) and retry.");
    process.exit(1);
  }
}

const countPages = (file) => (fs.readFileSync(file, "latin1").match(/\/Type\s*\/Page(?!s)/g) ?? []).length;

const docs = [
  ["Resume", resumeHtml(), app.maxResumePages ?? 2],
  ["Cover Letter", coverHtml(), 1],
].filter(([, html]) => html);

const { chromium } = loadPlaywright();
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage();
let ok = true;
for (const [label, html, maxPages] of docs) {
  const base = path.join(outDir, `${cv.name} - ${label}`);
  fs.writeFileSync(`${base}.html`, html);
  await page.goto(`file://${base}.html`);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: `${base}.pdf`, format: "Letter", preferCSSPageSize: true, printBackground: true });
  const pages = countPages(`${base}.pdf`);
  const fits = pages <= maxPages;
  ok &&= fits;
  console.log(`${fits ? "ok  " : "OVER"} ${label}: ${pages} page(s) (max ${maxPages}) -> ${base}.pdf`);
}
await browser.close();
process.exit(ok ? 0 : 2);
