// Reads and checks app/data/profile.json, and shapes it for each page's
// loader. Server-only (the .server suffix keeps it out of client bundles),
// so CV-only material stays off the wire: a page gets just what it renders.

import json from "./profile.json";
import {
  bulletText,
  decisionText,
  kindLabels,
  projectLabel,
  type CaseStudy,
  type CaseStudyPage,
  type ProfileData,
  type Project,
  type ProjectCard,
  type ProjectKind,
  type SiteCompany,
  type SiteInfo,
  type SiteLink,
} from "./profile";

// Fails the typecheck if the JSON drifts from the shape the site and the CV
// rely on, such as a missing field or a malformed bullet.
const data: ProfileData = json;

/** Links the site shows, named for the site (GitHub, LinkedIn, …). */
const siteLinks: SiteLink[] = data.links
  .filter((link) => link.site !== false)
  .map(({ name, label, href }) => ({ label: name ?? label, href }));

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

// A case study that's missing a part fails the build, naming the project,
// rather than rendering a thin page.
const fail = (slug: string, why: string): never => {
  throw new Error(`app/data/profile.json: project "${slug}" ${why}`);
};
const isKind = (kind: string): kind is ProjectKind => kind in kindLabels;

const projects: Project[] = data.projects.map((project) => {
  const { slug, kind } = project;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail(slug, "needs a kebab-case slug");
  if (!isKind(kind)) return fail(slug, `has an unknown kind "${kind}"`);
  if (project.company) {
    if (kind !== "work") fail(slug, "names a company but isn't work");
    const employer = data.experience.find((c) => c.company === project.company);
    if (!employer) {
      return fail(slug, `names "${project.company}", which isn't in experience`);
    }
    const { product } = project;
    if (product && !employer.roles.some((r) => r.title.endsWith(`— ${product}`))) {
      fail(slug, `names "${product}", which no ${employer.company} role does`);
    }
  } else if (project.product) {
    fail(slug, "names a product without its company");
  }
  if ((project.tags?.length ?? 0) > 7) fail(slug, "has more than 7 tags");
  // Rendered with <Link>, so they must stay on this site.
  for (const { href } of project.links ?? []) {
    if (!href.startsWith("/")) fail(slug, `links to "${href}", which isn't a site path`);
  }
  if (project.detail !== false) {
    if (!project.outcome) fail(slug, "needs an outcome");
    if (!project.role) fail(slug, "needs a role");
    const n = project.decisions?.length ?? 0;
    if (n < 2 || n > 3) fail(slug, `needs 2-3 decisions, not ${n}`);
    if (!project.figure) fail(slug, "needs a figure");
    if (!project.href && !project.github && !project.private) {
      fail(slug, "needs a link or a private note");
    }
  }
  return { ...project, kind };
});

const slugs = new Set(projects.map(({ slug }) => slug));
if (slugs.size !== projects.length) {
  throw new Error("app/data/profile.json: project slugs must be unique");
}

const caseStudies = projects.filter(
  (project): project is CaseStudy => project.detail !== false
);

/** Paths of every case study, for the sitemap. */
export const caseStudySlugs = caseStudies.map(({ slug }) => slug);

const role = data.headline.split(" · ")[0];
/** The headline as running text: "Principal Software Engineer, Full Stack". */
const headlineText = data.headline.replace(" · ", ", ");

/** The root loader: what every page needs. */
export const site: SiteInfo = {
  name: data.name,
  headline: data.headline,
  role,
  valueStatement: data.valueStatement,
  location: data.location,
  links: {
    linkedin: findLink("www.linkedin.com"),
    github: findLink("github.com"),
    twitter: findLink("twitter.com"),
  },
  worksFor: data.experience[0].company,
  alumniOf: data.education.where.replace(/,\s*\d{4}$/, ""),
};

/** The home page. */
export const home = {
  description: `${data.name}, ${headlineText}. ${data.valueStatement}`,
  approach: data.approach,
  /** e.g. "Cornwall, Ontario · Eastern Time". Rendered only when set (#7). */
  status: data.location as string | undefined,
  /** Public URL of the PDF résumé. Rendered only when set (#7). */
  resumeUrl: undefined as string | undefined,
};

// About's own description, not the home pitch: what the page covers, and
// the first of the deep skills.
const topSkills = data.skills[0].items.slice(0, 4);
const skillList = `${topSkills.slice(0, -1).join(", ")} and ${topSkills.at(-1)}`;

const experience: SiteCompany[] = data.experience.map(
  ({ company, period, note, cvCondensed, roles }) => ({
    company,
    period,
    note,
    cvCondensed,
    roles: roles.map(({ title, period, bullets }) => ({
      title,
      period,
      bullets: bullets.map(bulletText),
    })),
  })
);

/** The About page. */
export const about = {
  description: `${data.name}, ${headlineText}. Experience, outcomes and skills across ${skillList}.`,
  valueStatement: data.valueStatement,
  /** The intro after the value statement; also the CV summary. */
  intro: [data.approach, ...data.about.map(bulletText)],
  highlights: data.highlights,
  experience,
  skills: data.skills,
  education: data.education,
  links: siteLinks,
};

const card = (project: Project): ProjectCard => {
  const external = project.github ?? project.href;
  return {
    slug: project.slug,
    label: projectLabel(project),
    name: project.name,
    summary: project.outcome ?? project.intro,
    tags: project.tags,
    detail: project.detail !== false,
    external: external ? { label: project.meta ?? "Visit", href: external } : undefined,
  };
};

/** The Projects page. */
export const projectList = {
  description: `Case studies by ${data.name}, ${headlineText}: ${caseStudies
    .map(({ name }) => name)
    .join(", ")}.`,
  projects: projects.map(card),
};

const page = (study: CaseStudy): CaseStudyPage => ({
  slug: study.slug,
  label: projectLabel(study),
  name: study.name,
  outcome: study.outcome,
  intro: study.intro,
  role: study.role,
  decisions: study.decisions.map(decisionText),
  also: study.also,
  figure: study.figure,
  href: study.href,
  github: study.github,
  private: study.private,
  links: study.links,
  isWork: study.kind === "work",
  tags: study.tags,
});

/**
 * A case study and the one after it, or undefined for an unknown slug. The
 * next one wraps around, and is left out when it would be the same page.
 */
export const caseStudy = (slug: string | undefined) => {
  const index = caseStudies.findIndex((p) => p.slug === slug);
  if (index === -1) return undefined;
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  return {
    study: page(study),
    next:
      next.slug === study.slug
        ? null
        : { slug: next.slug, name: next.name, outcome: next.outcome },
  };
};
