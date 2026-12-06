// The types of app/data/profile.json, the single source of profile data for
// both the website and the PDF résumé
// (.claude/skills/cv-cover-letter/render.mjs), and the shapes the pages get
// from their loaders. Edit the JSON, not this file. One-off tailoring for an
// application belongs in that application's .applications/*.json overrides,
// never in the shared profile.
//
// Safe in the browser: no data, only types and pure helpers. The JSON is
// read in profile.server.ts, so CV-only fields (extraBullets, extraSkills,
// metaHref, the cv markers) never reach a client bundle; each loader sends
// only what its page renders.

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
export type ProjectData = {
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

export const bulletText = (bullet: Bullet) =>
  typeof bullet === "string" ? bullet : bullet.text;

// What the loaders send. Only fields a page renders, already worded for the
// site (bullets as text, decisions as sentences, labels resolved).

/** A link as the site names it. */
export type SiteLink = { label: string; href: string };

/** The root loader's data: the footer, the shared meta and the Person node. */
export type SiteInfo = {
  name: string;
  headline: string;
  /** "Principal Software Engineer", the headline's first half. */
  role: string;
  valueStatement: string;
  location: string;
  links: { linkedin: SiteLink; github: SiteLink; twitter: SiteLink };
  /** The current employer, for the Person node. */
  worksFor: string;
  /** The school, without its year, for the Person node. */
  alumniOf: string;
};

/** A company on About: CV-only extras and markers removed. */
export type SiteCompany = {
  company: string;
  period: string;
  note?: string;
  /** Shown in the condensed "Earlier roles" block. */
  cvCondensed?: boolean;
  roles: { title: string; period: string; bullets: string[] }[];
};

/** A card on /projects. */
export type ProjectCard = {
  slug: string;
  label: string;
  name: string;
  /** The outcome, or the intro when there is none. */
  summary: string;
  tags?: string[];
  /** True when the project has its own case-study page. */
  detail: boolean;
  /** Link-only cards: where the card's link goes, and its text. */
  external?: SiteLink;
};

/** A case study, as its page prints it. */
export type CaseStudyPage = {
  slug: string;
  label: string;
  name: string;
  outcome: string;
  intro: string;
  role: string;
  /** "Chose … over …, because …." sentences. */
  decisions: string[];
  also?: string[];
  figure: { title: string; desc: string };
  href?: string;
  github?: string;
  private?: string;
  links?: SiteLink[];
  /** Work links back to the experience it came from. */
  isWork: boolean;
  tags?: string[];
};
