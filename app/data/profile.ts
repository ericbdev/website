// Profile data used by the site's home hero and page meta.
//
// Values are taken from .claude/skills/cv-cover-letter/profile.json, the
// source the PDF résumé is rendered from. When the site and the PDF share one
// source (#8), replace the body of this file with an import from it; nothing
// that reads `profile` should need to change.

export type ProfileLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  headline: string;
  valueStatement: string;
  /** e.g. "Cornwall, Ontario · Eastern Time". Rendered only when set (#7). */
  status?: string;
  /** Public URL of the PDF résumé. Rendered only when set (#7). */
  resumeUrl?: string;
  /** Write-up on how the logo animation works. Rendered only when set (#10). */
  logoWriteupUrl?: string;
  links: {
    linkedin: ProfileLink;
    github: ProfileLink;
    twitter: ProfileLink;
  };
};

export const profile: Profile = {
  name: "Eric Bright",
  headline: "Principal Software Engineer · Frontend Platform & Design Systems",
  valueStatement:
    "I build the templates, component libraries and standards that make whole engineering teams faster.",
  links: {
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/eric-bright/",
    },
    github: { label: "GitHub", href: "https://github.com/ericbdev/" },
    twitter: { label: "Twitter", href: "https://twitter.com/ericbdev" },
  },
};
