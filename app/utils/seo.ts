import type { MetaDescriptor } from "@remix-run/node";

import { profile } from "~/data/profile";

/**
 * Production origin. Canonicals, og:url and og:image always name it, even on
 * a Vercel preview, so a preview never competes with the live site. Don't
 * derive it from VERCEL_URL or the request host.
 */
export const SITE_URL = "https://ericbdev.com";

/** The #7 Person node; case studies point their `author` at it. */
export const PERSON_ID = `${SITE_URL}/#person`;

/** "Principal Software Engineer", from "Principal Software Engineer · Full Stack". */
const role = profile.headline.split(" · ")[0];

/** The site-wide card: 1200×630, the size LinkedIn and X expect. */
const DEFAULT_IMAGE = {
  src: "/og/default.png",
  alt: `The ericbdev wordmark over ${profile.name}, ${profile.headline}: ${profile.valueStatement}`,
};

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

type Seo = {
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
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = "website",
  noindex = false,
}: Seo): MetaDescriptor[] {
  const fullTitle = title
    ? `${title} · ${profile.name}, ${role}`
    : `${profile.name} · ${profile.headline}`;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image.src);

  return [
    { title: fullTitle },
    { name: "description", content: description },
    ...(noindex
      ? [{ name: "robots", content: "noindex" }]
      : [{ tagName: "link", rel: "canonical", href: url }]),
    { property: "og:site_name", content: profile.name },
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
export const personJsonLd = {
  "script:ld+json": {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    jobTitle: role,
    description: profile.valueStatement,
    url: SITE_URL,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    worksFor: { "@type": "Organization", name: profile.experience[0].company },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.where.replace(/,\s*\d{4}$/, ""),
    },
    sameAs: Object.values(profile.links).map(({ href }) => href),
  },
};

/** The headline as running text: "Principal Software Engineer, Full Stack". */
export const headlineText = profile.headline.replace(" · ", ", ");
