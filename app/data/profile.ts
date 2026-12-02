// The site's view of app/data/profile.json, the single source of profile
// data for both the website and the PDF résumé
// (.claude/skills/cv-cover-letter/render.mjs). Edit the JSON, not this file.
// One-off tailoring for an application belongs in that application's
// .applications/*.json overrides, never in the shared profile.

import data from "./profile.json";

export type ProfileLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  headline: string;
  valueStatement: string;
  /** How the work gets done; a short paragraph under the value statement. */
  approach?: string;
  location: string;
  /** e.g. "Cornwall, Ontario · Eastern Time". Rendered only when set (#7). */
  status?: string;
  /** Public URL of the PDF résumé. Rendered only when set (#7). */
  resumeUrl?: string;
  links: {
    linkedin: ProfileLink;
    github: ProfileLink;
  };
};

const findLink = (host: string, label: string): ProfileLink => {
  const link = data.links.find(({ href }) => new URL(href).host === host);
  if (!link) {
    throw new Error(`app/data/profile.json: no link for ${host}`);
  }
  return { label, href: link.href };
};

export const profile: Profile = {
  name: data.name,
  headline: data.headline,
  valueStatement: data.valueStatement,
  approach: data.approach,
  location: data.location,
  links: {
    linkedin: findLink("www.linkedin.com", "LinkedIn"),
    github: findLink("github.com", "GitHub"),
  },
};
