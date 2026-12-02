// The site's typed view of app/data/profile.json, the single source of
// profile data for both the website and the PDF résumé
// (.claude/skills/cv-cover-letter/render.mjs). Edit the JSON, not this file.
// One-off tailoring for an application belongs in that application's
// .applications/*.json overrides, never in the shared profile.

import json from "./profile.json";

/** A bullet is shown on the site and the CV, unless marked `cv: false`. */
export type Bullet = string | { text: string; cv: boolean };

export type Role = {
  title: string;
  period: string;
  bullets: Bullet[];
  /** Verified extras for tailoring a CV. Never shown on the site. */
  extraBullets?: string[];
};

export type Company = {
  company: string;
  period: string;
  /** Printed as one line under "Earlier roles" on the CV. */
  cvCondensed?: boolean;
  roles: Role[];
};

export type ProfileLink = {
  /** How the CV prints it, e.g. "github.com/ericbdev". */
  label: string;
  href: string;
  /** How the site names it, e.g. "GitHub". */
  name?: string;
  site?: boolean;
  cv?: boolean;
};

/** An outcome for the About highlights. No company or product names. */
export type Highlight = {
  figure: string;
  line: string;
  /** A role title from `experience`, without the company suffix. */
  role: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
  /** Working knowledge: plain text on the site, not outlined tags. */
  plain?: boolean;
};

export type ProfileData = {
  name: string;
  headline: string;
  valueStatement: string;
  /** How the work gets done; a short paragraph under the value statement. */
  approach: string;
  /**
   * The About intro after the value statement and approach, one paragraph
   * each. The CV summary is the same intro, minus `cv: false` paragraphs.
   */
  about: Bullet[];
  /** Site-only: the same outcomes are in the CV's bullets. */
  highlights: Highlight[];
  location: string;
  links: ProfileLink[];
  skills: SkillGroup[];
  /** Verified skills kept for tailoring a CV. Never shown on the site. */
  extraSkills?: string[];
  experience: Company[];
  education: { title: string; where: string };
};

// Fails the typecheck if the JSON drifts from the shape the site and the CV
// rely on, such as a missing field or a malformed bullet.
const data: ProfileData = json;

export const bulletText = (bullet: Bullet) =>
  typeof bullet === "string" ? bullet : bullet.text;

/** Links the site shows, named for the site (GitHub, LinkedIn, …). */
export const siteLinks = data.links
  .filter((link) => link.site !== false)
  .map((link) => ({ ...link, label: link.name ?? link.label }));

const findLink = (host: string) => {
  const link = siteLinks.find(({ href }) => new URL(href).host === host);
  if (!link) {
    throw new Error(`app/data/profile.json: no link for ${host}`);
  }
  return link;
};

// A highlight names the role it came from, so a renamed role fails the build
// instead of leaving a stale card.
const roleTitles = data.experience.flatMap((c) => c.roles.map((r) => r.title));
for (const { role } of data.highlights) {
  if (!roleTitles.some((title) => title.startsWith(role))) {
    throw new Error(`app/data/profile.json: highlight role "${role}" isn't a role`);
  }
}

export const profile = {
  name: data.name,
  headline: data.headline,
  valueStatement: data.valueStatement,
  approach: data.approach,
  about: data.about,
  highlights: data.highlights,
  location: data.location,
  /** e.g. "Cornwall, Ontario · Eastern Time". Rendered only when set (#7). */
  status: undefined as string | undefined,
  /** Public URL of the PDF résumé. Rendered only when set (#7). */
  resumeUrl: undefined as string | undefined,
  links: {
    linkedin: findLink("www.linkedin.com"),
    github: findLink("github.com"),
  },
  skills: data.skills,
  experience: data.experience,
  education: data.education,
};

export type Profile = typeof profile;
