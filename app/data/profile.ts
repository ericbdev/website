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
  /** One line under the company name, e.g. an acquisition. Site and CV. */
  note?: string;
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

/**
 * A case-study decision. The type forces the alternative it beat: the site
 * and the CV both print "Chose {choice} over {over}, because {because}."
 */
export type Decision = { choice: string; over: string; because: string };

export const decisionText = ({ choice, over, because }: Decision) =>
  `Chose ${choice} over ${over}, because ${because}.`;

/** Who the work belongs to, shown on every card so a reader can tell. */
export const kindLabels = {
  work: "Work",
  own: "Own project",
  site: "This site",
} as const;

export type ProjectKind = keyof typeof kindLabels;

/** The card's label, e.g. "Work at Siteimprove · MarketMuse". */
export const projectLabel = ({
  kind,
  company,
  product,
}: {
  kind: ProjectKind;
  company?: string;
  product?: string;
}) =>
  kind === "work" && company
    ? `Work at ${[company, product].filter(Boolean).join(" · ")}`
    : kindLabels[kind];

/** As stored in the JSON, where `kind` is a plain string until checked. */
type ProjectData = {
  /** The URL segment: /projects/{slug}, and public/og/{slug}.png. */
  slug: string;
  kind: string;
  /**
   * Work only: the employer, as in `experience`. Work is listed under its
   * company; only internals that could be IP are left out.
   */
  company?: string;
  /** Work only: the product, as a role title in that company ends with it. */
  product?: string;
  name: string;
  /** Context: one or two sentences. Also the CV's project line. */
  intro: string;
  /** Live site. */
  href?: string;
  /** How the CV labels the link. */
  meta?: string;
  metaHref?: string;
  /** Public source. Private projects carry a `private` note instead. */
  github?: string;
  private?: string;
  /** Printed on the CV unless false. */
  cv?: boolean;
  /** False for link-only cards with no case-study page. */
  detail?: boolean;
  /** One line: a sourced number or a verifiable fact. Leads the card. */
  outcome?: string;
  role?: string;
  /** Two or three. They're also the project's bullets on the CV. */
  decisions?: Decision[];
  /** Short extras worth a line, under the decisions. Site only. */
  also?: string[];
  /** The case study's figure: its accessible title and description. */
  figure?: { title: string; desc: string };
  /** Further links, such as a related page on this site. */
  links?: { label: string; href: string }[];
  tags?: string[];
};

export type Project = Omit<ProjectData, "kind"> & { kind: ProjectKind };

/** A project with its own page at /projects/{slug}. */
export type CaseStudy = Project &
  Required<Pick<Project, "outcome" | "role" | "decisions" | "figure">>;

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
  /** In the order the Projects page shows them. */
  projects: ProjectData[];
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

// A case study that's missing a part fails the build, naming the project,
// rather than rendering a thin page.
const fail = (slug: string, why: string): never => {
  throw new Error(`app/data/profile.json: project "${slug}" ${why}`);
};
const isKind = (kind: string): kind is ProjectKind => kind in kindLabels;

export const projects: Project[] = data.projects.map((project) => {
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

export const caseStudies = projects.filter(
  (project): project is CaseStudy => project.detail !== false
);

export const profile = {
  name: data.name,
  headline: data.headline,
  valueStatement: data.valueStatement,
  approach: data.approach,
  about: data.about,
  highlights: data.highlights,
  location: data.location,
  /** e.g. "Cornwall, Ontario · Eastern Time". Rendered only when set (#7). */
  status: data.location as string | undefined,
  /** Public URL of the PDF résumé. Rendered only when set (#7). */
  resumeUrl: undefined as string | undefined,
  links: {
    linkedin: findLink("www.linkedin.com"),
    github: findLink("github.com"),
    twitter: findLink("twitter.com"),
  },
  skills: data.skills,
  experience: data.experience,
  education: data.education,
};

export type Profile = typeof profile;
