import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import cx from "classnames";

import { pageShell, pageTitle, sectionTitle, textLink } from "~/config/ui";
import { bulletText, profile, siteLinks } from "~/data/profile";
import { headlineText, personJsonLd, seo } from "~/utils/seo";

import { Experience } from "./Experience";
import { Highlights } from "./Highlights";
import { Skills } from "./Skills";

// About's own description, not the home pitch: what the page covers, and
// the first of the deep skills.
const topSkills = profile.skills[0].items.slice(0, 4);
const skillList = `${topSkills.slice(0, -1).join(", ")} and ${topSkills.at(-1)}`;
const description = `${profile.name}, ${headlineText}. Experience, outcomes and skills across ${skillList}.`;

export const meta: MetaFunction = () =>
  [
    ...seo({ title: "About", description, path: "/about", type: "profile" }),
    personJsonLd,
  ];

export default function Component() {
  return (
    <div className={cx(pageShell, "py-16")}>
      <h1 className={cx(pageTitle, "mb-12")}>
        About
      </h1>

      {/* The intro is also the CV summary (cv-cover-letter/render.mjs). */}
      <div className="mb-14 max-w-[65ch]">
        <p className="text-lg leading-relaxed text-gray-700 mb-4">
          {profile.valueStatement}
        </p>
        {[profile.approach, ...profile.about.map(bulletText)].map((text) => (
          <p
            key={text}
            className="text-base leading-relaxed text-gray-600 mb-4 last:mb-0"
          >
            {text}
          </p>
        ))}
      </div>

      <section aria-labelledby="about-highlights" className="mb-14">
        <h2
          id="about-highlights"
          className={cx(sectionTitle, "mb-6")}
        >
          Highlights
        </h2>
        <Highlights items={profile.highlights} />
        {/* The numbers live here; the case studies show how they happened. */}
        <Link
          to="/projects"
          prefetch="intent"
          className={cx("mt-6 inline-block py-1", textLink)}
        >
          Read the case studies
        </Link>
      </section>

      <section aria-labelledby="about-experience" className="mb-14">
        <h2
          id="about-experience"
          className={cx(sectionTitle, "mb-8")}
        >
          Experience
        </h2>
        <Experience companies={profile.experience} />
      </section>

      <section aria-labelledby="about-skills" className="mb-14">
        <h2
          id="about-skills"
          className={cx(sectionTitle, "mb-6")}
        >
          Skills
        </h2>
        <Skills groups={profile.skills} />
      </section>

      <section aria-labelledby="about-education" className="mb-14">
        <h2
          id="about-education"
          className={cx(sectionTitle, "mb-4")}
        >
          Education
        </h2>
        <p className="text-gray-700">{profile.education.title}</p>
        <p className="text-sm text-gray-500">{profile.education.where}</p>
      </section>

      <section aria-labelledby="about-links">
        <h2
          id="about-links"
          className={cx(sectionTitle, "mb-4")}
        >
          Find me
        </h2>
        <ul className="flex flex-col gap-1">
          {siteLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className={cx("inline-block py-1", textLink)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
