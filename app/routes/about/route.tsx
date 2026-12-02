import type { MetaFunction } from "@remix-run/node";

import { bulletText, profile, siteLinks } from "~/data/profile";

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

      {/* Skills */}
      <div className="mb-14">
        <h2 className="text-2xl font-light font-display mb-6 text-accent-dark">
          Skills
        </h2>
        <div className="flex flex-col gap-4">
          {profile.skills.map(({ label: category, items }) => (
            <div key={category} className="flex flex-col sm:flex-row sm:items-start gap-2">
              <span className="text-sm font-medium text-gray-400 w-28 shrink-0 pt-1">
                {category}
              </span>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1 rounded-full border-[1.5px] border-accent-base text-accent-dark text-sm font-medium"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="mb-14">
        <h2 className="text-2xl font-light font-display mb-8 text-accent-dark">
          Experience
        </h2>
        <div className="flex flex-col gap-10">
          {profile.experience.map(({ company, period, roles }) => (
            <div key={company}>
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-xl font-normal font-display">{company}</h3>
                <span className="text-sm text-gray-400">{period}</span>
              </div>
              <div className="flex flex-col gap-6 pl-4 border-l border-gray-100">
                {roles.map((role) => (
                  <div key={role.title}>
                    <div className="flex items-baseline justify-between mb-2">
                      <p className="font-medium text-gray-800">{role.title}</p>
                      {role.period && (
                        <span className="text-sm text-gray-400">
                          {role.period}
                        </span>
                      )}
                    </div>
                    <ul className="flex flex-col gap-2">
                      {role.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="text-sm text-gray-600 leading-relaxed pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-accent-base"
                        >
                          {bulletText(bullet)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mb-14">
        <h2 className="text-2xl font-light font-display mb-4 text-accent-dark">
          Education
        </h2>
        <p className="text-gray-700">{profile.education.title}</p>
        <p className="text-sm text-gray-400">{profile.education.where}</p>
      </div>

      {/* Find me */}
      <div>
        <h2 className="text-2xl font-light font-display mb-4 text-accent-dark">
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
      </div>
    </div>
  );
}
