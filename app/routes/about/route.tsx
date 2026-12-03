import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";

import { bulletText, profile, siteLinks } from "~/data/profile";
import { seo } from "~/utils/seo";

import { Experience } from "./Experience";
import { Highlights } from "./Highlights";
import { Skills } from "./Skills";

// About's own description, not the home pitch: what the page covers, and
// the first of the deep skills.
const [a, b, c, d] = profile.skills[0].items;
const description = `${profile.name}, ${profile.headline.replace(
  " · ",
  ", "
)}. Experience, outcomes and skills across ${a}, ${b}, ${c} and ${d}.`;

export const meta: MetaFunction = () =>
  seo({ title: "About", description, path: "/about", type: "profile" });

export default function Component() {
  return (
    <div className="mx-auto max-w-screen-lg px-6 py-16">
      <h1 className="leading-tight text-6xl font-light font-display mb-12">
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
          className="text-2xl font-light font-display mb-6 text-accent-dark"
        >
          Highlights
        </h2>
        <Highlights items={profile.highlights} />
        {/* The numbers live here; the case studies show how they happened. */}
        <Link
          to="/projects"
          prefetch="intent"
          className="mt-6 inline-block text-accent-base hover:text-accent-dark transition-colors duration-300 underline underline-offset-2"
        >
          Read the case studies
        </Link>
      </section>

      <section aria-labelledby="about-experience" className="mb-14">
        <h2
          id="about-experience"
          className="text-2xl font-light font-display mb-8 text-accent-dark"
        >
          Experience
        </h2>
        <Experience companies={profile.experience} />
      </section>

      <section aria-labelledby="about-skills" className="mb-14">
        <h2
          id="about-skills"
          className="text-2xl font-light font-display mb-6 text-accent-dark"
        >
          Skills
        </h2>
        <Skills groups={profile.skills} />
      </section>

      <section aria-labelledby="about-education" className="mb-14">
        <h2
          id="about-education"
          className="text-2xl font-light font-display mb-4 text-accent-dark"
        >
          Education
        </h2>
        <p className="text-gray-700">{profile.education.title}</p>
        <p className="text-sm text-gray-500">{profile.education.where}</p>
      </section>

      <section aria-labelledby="about-links">
        <h2
          id="about-links"
          className="text-2xl font-light font-display mb-4 text-accent-dark"
        >
          Find me
        </h2>
        <ul className="flex flex-col gap-2">
          {siteLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-accent-base hover:text-accent-dark transition-colors duration-300 underline underline-offset-2"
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
