import type { MetaDescriptor } from "@remix-run/node";

import type { SiteInfo } from "~/data/profile";

/**
 * Production origin. Canonicals, og:url and og:image always name it, even on
 * a Vercel preview, so a preview never competes with the live site. Don't
 * derive it from VERCEL_URL or the request host.
 */
export const SITE_URL = "https://ericbdev.com";

/** The #7 Person node; case studies point their `author` at it. */
export const PERSON_ID = `${SITE_URL}/#person`;

/** The site-wide card: 1200×630, the size LinkedIn and X expect. */
const defaultImage = (site: SiteInfo) => ({
  src: "/og/default.png",
  alt: `The ericbdev wordmark over ${site.name}, ${site.headline}: ${site.valueStatement}`,
});

/**
 * The root loader's site data, for a route's meta. Meta runs in the browser
 * too, so it reads the profile from loader data, never from the module.
 */
export const siteFrom = (
  matches: readonly { id: string; data: unknown }[]
): SiteInfo | undefined =>
  (matches.find(({ id }) => id === "root")?.data as { site?: SiteInfo } | undefined)
    ?.site;

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

type Seo = {
  site: SiteInfo;
  /** The page's own name, e.g. "About". Omit for the home page. */
  title?: string;
  description: string;
  /** Path of the canonical URL, e.g. "/about". */
  path: string;
  image?: { src: string; alt: string };
  type?: "website" | "profile" | "article";
  /** For pages that shouldn't be indexed, such as the 404. */
  noindex?: boolean;
};

/**
 * Every tag a shared link or a search result needs. Remix v2 replaces the
 * parent route's meta with the child's, so each route returns the full set.
 */
export function seo({
  site,
  title,
  description,
  path,
  image = defaultImage(site),
  type = "website",
  noindex = false,
}: Seo): MetaDescriptor[] {
  const fullTitle = title
    ? `${title} · ${site.name}, ${site.role}`
    : `${site.name} · ${site.headline}`;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image.src);

  return [
    { title: fullTitle },
    { name: "description", content: description },
    ...(noindex
      ? [{ name: "robots", content: "noindex" }]
      : [{ tagName: "link", rel: "canonical", href: url }]),
    { property: "og:site_name", content: site.name },
    { property: "og:type", content: type },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: image.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@ericbdev" },
    { name: "twitter:creator", content: "@ericbdev" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: image.alt },
  ];
}

/**
 * The #7 Person node, emitted on / and /about. Case studies point their
 * `author` at its @id. No email or phone: LinkedIn is the contact route.
 */
export const personJsonLd = (site: SiteInfo) => ({
  "script:ld+json": {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    jobTitle: site.role,
    description: site.valueStatement,
    url: SITE_URL,
    address: { "@type": "PostalAddress", addressLocality: site.location },
    worksFor: { "@type": "Organization", name: site.worksFor },
    alumniOf: { "@type": "CollegeOrUniversity", name: site.alumniOf },
    sameAs: Object.values(site.links).map(({ href }) => href),
  },
});
