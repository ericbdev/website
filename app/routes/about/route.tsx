import type { MetaFunction } from "@remix-run/node";

import { profile, siteLinks } from "~/data/profile";

import { Experience } from "./Experience";
import { Skills } from "./Skills";

const description = `${profile.name}, ${profile.headline.replace(
  " · ",
  ", "
)}. ${profile.valueStatement}`;

export const meta: MetaFunction = () => [
  { title: "About | @ericbdev" },
  { name: "description", content: description },
  { property: "og:title", content: "About | @ericbdev" },
  { property: "og:description", content: description },
  { property: "og:type", content: "profile" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:creator", content: "@ericbdev" },
];

export default function Component() {
  return (
    <div className="mx-auto max-w-screen-lg px-6 py-16">
      <h1 className="leading-tight text-6xl font-light font-display mb-12">
        About
      </h1>

      {/* Bio */}
      <div className="mb-14">
        <p className="text-lg leading-relaxed text-gray-700 mb-4">
          I've been building for the web for over 14 years. At my heart I'm a
          full stack developer, and my passion is user experience
          — creating tools that people actually want to use, whether that's a
          graphical interface, a command line application, or a suite of APIs.
        </p>
        <p className="text-base leading-relaxed text-gray-600 mb-4">
          My roots are in frontend development, but I've built up real depth in
          backend and infrastructure over the years. That range lets me
          understand the full end-to-end cycle regardless of where the work
          lives in the stack.
        </p>
        <p className="text-base leading-relaxed text-gray-600">
          TypeScript is my primary language — that's where my strength is.
          Python is my second, and I reach for it often. Right now I'm a
          Principal Software Engineer at{" "}
          <span className="text-accent-dark font-medium">
            MarketMuse (Siteimprove)
          </span>
          , and this site is my own corner of the internet to build and ship
          ideas outside of work.
        </p>
      </div>

      <section aria-labelledby="about-skills" className="mb-14">
        <h2
          id="about-skills"
          className="text-2xl font-light font-display mb-6 text-accent-dark"
        >
          Skills
        </h2>
        <Skills groups={profile.skills} />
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
