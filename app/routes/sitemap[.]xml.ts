import type { LoaderFunction } from "@remix-run/node";

import { TRIANGULATION_PATH } from "~/config/constants";
import { caseStudySlugs } from "~/data/profile.server";
import { SITE_URL } from "~/utils/seo";

const routes = [
  { path: "/", priority: "1.0", changefreq: "monthly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/projects", priority: "0.8", changefreq: "monthly" },
  // Every case study in the profile, so a new one is listed when it ships.
  ...caseStudySlugs.map((slug) => ({
    path: `/projects/${slug}`,
    priority: "0.7",
    changefreq: "monthly",
  })),
  { path: TRIANGULATION_PATH, priority: "0.3", changefreq: "yearly" },
];

export const loader: LoaderFunction = () => {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    ({ path, priority, changefreq }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
};
