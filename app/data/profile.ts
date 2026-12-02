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
  /** How the work gets done; a short paragraph under the value statement. */
  approach?: string;
  /** e.g. "Cornwall, Ontario · Eastern Time". Rendered only when set (#7). */
  status?: string;
  /** Public URL of the PDF résumé. Rendered only when set (#7). */
  resumeUrl?: string;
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
    "I'm a full stack engineer who brings ideas to life from first principles.",
  // Grounded in the CV: design proposals and ADRs, the React/TypeScript
  // product work, the Python and Node.js services, AWS and Kubernetes, and
  // the evaluation harness behind Topic Model.
  approach:
    "I start with the problem and write the design down, so the team agrees before anyone builds. Then I build it end to end: React and TypeScript interfaces, Python and Node.js services, and the AWS infrastructure under them. I measure as I go, so each change earns its place.",
  links: {
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/eric-bright/",
    },
    github: { label: "GitHub", href: "https://github.com/ericbdev/" },
    twitter: { label: "Twitter", href: "https://twitter.com/ericbdev" },
  },
};
