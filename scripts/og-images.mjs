#!/usr/bin/env node
// Render the link-preview images (1200×630 PNG) that LinkedIn and X show
// when someone shares a page:
//
//   node scripts/og-images.mjs
//
// One per case study (public/og/{slug}.png) and one for every other page
// (public/og/default.png), all from app/data/profile.json and the wordmark
// paths in app/components/Logo/LogoFull.tsx, so they never drift from the
// site. Rerun it and commit the PNGs after changing a project's name,
// outcome or kind.
//
// Static on purpose: these change a few times a year, so per-request image
// generation would add a function, cold starts and a font pipeline for
// nothing. Type is system-ui at a light weight, like the site; check the
// output if the machine has no light system font.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(repo, p), "utf8");
const profile = JSON.parse(read("app/data/profile.json"));
const outDir = path.join(repo, "public/og");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The site's kind labels (kindLabels and projectLabel in app/data/profile.ts).
const kindLabels = {
  work: "Work",
  own: "Own project",
  site: "This site",
};

const role = profile.headline.split(" · ")[0];

const wordmark = () => {
  const src = read("app/components/Logo/LogoFull.tsx");
  const paths = [...src.matchAll(/\sd="([^"]+)"/g)]
    .map((m) => `<path d="${m[1]}"/>`)
    .join("");
  return `<svg class="mark" viewBox="0 0 370 120" fill="currentColor">${paths}</svg>`;
};

// DESIGN.md: white ground, ink and greys, teal only as a line and a label.
const page = ({ eyebrow, title, line }) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body {
    width: 1200px; height: 630px; padding: 60px 88px 56px;
    display: flex; flex-direction: column;
    font-family: system-ui, sans-serif; font-weight: 300;
    color: #1f2937; background: #fff;
  }
  body > * { flex-shrink: 0; }
  .mark { width: 197px; height: 64px; color: #000; }
  .eyebrow { margin-top: 40px; font-size: 28px; font-weight: 400; color: #6b7280; }
  h1 { margin-top: 48px; font-size: 68px; font-weight: 300; line-height: 1.1; color: #000; }
  .eyebrow + h1 { margin-top: 8px; }
  p { margin: 20px 0 28px; max-width: 34ch; font-size: 32px; line-height: 1.4; color: #4b5563; }
  footer {
    margin-top: auto; padding-top: 24px; border-top: 2px solid #1eb9c1;
    display: flex; justify-content: space-between; font-size: 26px; font-weight: 400;
  }
  footer span:last-child { color: #178f95; }
</style></head><body>
  ${wordmark()}
  ${eyebrow ? `<div class="eyebrow">${esc(eyebrow)}</div>` : ""}
  <h1>${esc(title)}</h1>
  <p>${esc(line)}</p>
  <footer><span>${esc(`${profile.name} · ${role}`)}</span><span>ericbdev.com</span></footer>
</body></html>`;

const cards = [
  {
    file: "default.png",
    html: page({
      title: profile.name,
      line: `${profile.headline}. ${profile.valueStatement}`,
    }),
  },
  ...profile.projects
    .filter((p) => p.detail !== false)
    .map((p) => ({
      file: `${p.slug}.png`,
      html: page({
        eyebrow:
          p.kind === "work" && p.company
            ? `Work at ${[p.company, p.product].filter(Boolean).join(" · ")}`
            : kindLabels[p.kind],
        title: p.name,
        line: p.outcome,
      }),
    })),
];

function loadPlaywright() {
  for (const base of [repo, process.cwd()]) {
    try {
      return createRequire(path.join(base, "noop.js"))("playwright");
    } catch {}
  }
  console.error(
    "Playwright not found. Install it (npm i -g playwright && npx playwright install chromium) and retry."
  );
  process.exit(1);
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}
);
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
fs.mkdirSync(outDir, { recursive: true });
let ok = true;
for (const { file, html } of cards) {
  await tab.setContent(html);
  // Text that runs past the frame would be cropped in every preview.
  const overflow = await tab.evaluate(
    () => document.body.scrollHeight > 630 || document.body.scrollWidth > 1200
  );
  if (overflow) {
    ok = false;
    console.error(`FAIL ${file}: the text overflows 1200×630; shorten it`);
  }
  await tab.screenshot({ path: path.join(outDir, file) });
  console.log(`${overflow ? "fail" : "ok  "} public/og/${file}`);
}
await browser.close();
process.exit(ok ? 0 : 2);
