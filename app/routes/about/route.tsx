import type { MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import cx from "classnames";

import { pageShell, pageTitle, sectionTitle, textLink } from "~/config/ui";
import { about } from "~/data/profile.server";
import { personJsonLd, seo, siteFrom } from "~/utils/seo";

import { Experience } from "./Experience";
import { Highlights } from "./Highlights";
import { Skills } from "./Skills";

export const loader = () => json(about);

export const meta: MetaFunction<typeof loader> = ({ data, matches }) => {
  const site = siteFrom(matches);
  if (!site || !data) return [];
  return [
    ...seo({
      site,
      title: "About",
      description: data.description,
      path: "/about",
      type: "profile",
    }),
    personJsonLd(site),
  ];
};

export default function Component() {
  const { valueStatement, intro, highlights, experience, skills, education, links } =
    useLoaderData<typeof loader>();

  return (
    <div className={cx(pageShell, "py-16")}>
      <h1 className={cx(pageTitle, "mb-12")}>
        About
      </h1>

      {/* The intro is also the CV summary (cv-cover-letter/render.mjs). */}
      <div className="mb-14 max-w-[65ch]">
        <p className="text-lg leading-relaxed text-gray-700 mb-4">
          {valueStatement}
        </p>
        {intro.map((text) => (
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
        <Highlights items={highlights} />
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
        <Experience companies={experience} />
      </section>

      <section aria-labelledby="about-skills" className="mb-14">
        <h2
          id="about-skills"
          className={cx(sectionTitle, "mb-6")}
        >
          Skills
        </h2>
        <Skills groups={skills} />
      </section>

      <section aria-labelledby="about-education" className="mb-14">
        <h2
          id="about-education"
          className={cx(sectionTitle, "mb-4")}
        >
          Education
        </h2>
        <p className="text-gray-700">{education.title}</p>
        <p className="text-sm text-gray-500">{education.where}</p>
      </section>

      <section aria-labelledby="about-links">
        <h2
          id="about-links"
          className={cx(sectionTitle, "mb-4")}
        >
          Find me
        </h2>
        <ul className="flex flex-col gap-1">
          {links.map(({ label, href }) => (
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
