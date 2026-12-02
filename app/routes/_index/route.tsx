import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import cx from "classnames";
import { ArrowRight, GitHub, Linkedin } from "react-feather";

import { LogoFull } from "~/components/Logo/LogoFull";
import { SELECTORS_HOME } from "~/config/domSelectors";
import { profile } from "~/data/profile";

import { LogoFlight } from "./LogoFlight";

const title = `${profile.name} · ${profile.headline}`;
const description = `${profile.name}, ${profile.headline.replace(
  " · ",
  ", "
)}. ${profile.valueStatement}`;

export const meta: MetaFunction = () => [
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { property: "og:image", content: "/og-image.png" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:site", content: "@ericbdev" },
  { name: "twitter:creator", content: "@ericbdev" },
];

const focusRing = cx([
  "focus-visible:outline",
  "focus-visible:outline-2",
  "focus-visible:outline-offset-2",
  "focus-visible:outline-accent-base",
]);

// Outlined pill, matching the tech tags on About and Projects.
const outlineButton = cx([
  "inline-flex",
  "items-center",
  "justify-center",
  "gap-2",
  "min-h-[44px]",
  "px-6",
  "rounded-full",
  "border-[1.5px]",
  "border-accent-base",
  "text-accent-dark",
  "hover:bg-accent-base",
  "hover:text-white",
  "transition-colors",
  "duration-300",
  focusRing,
]);

const textLink = cx([
  "text-accent-base",
  "hover:text-accent-dark",
  "transition-colors",
  "duration-300",
  "underline",
  "underline-offset-2",
  focusRing,
]);

const proofLinks = [
  { to: "/projects", label: "Selected work" },
  { to: "/about", label: "Experience and skills" },
];

export default function Component() {
  const { linkedin, github } = profile.links;

  return (
    <div className="layout--outer w-full">
      <LogoFlight />

      {/* The hero fills the first screen minus the header (76px) and a
          ~96px peek of the links below, which invites the first scroll and
          leaves room for the logo flight. */}
      <section
        aria-labelledby="home-title"
        className={cx([
          "flex",
          "flex-col",
          "justify-center",
          "min-h-[calc(100svh-76px-96px)]",
          "py-12",
        ])}
      >
        <LogoFull
          aria-hidden
          {...{ [SELECTORS_HOME.LOGO_START]: "" }}
          className={cx([
            "block",
            "w-[259px]",
            "h-[84px]",
            "md:w-[370px]",
            "md:h-[120px]",
            "mb-10",
          ])}
        />

        <h1
          id="home-title"
          className="font-display font-light leading-tight text-4xl md:text-5xl"
        >
          {profile.name}
        </h1>

        <p className="mt-3 text-lg md:text-xl text-accent-dark">
          {profile.headline}
        </p>

        <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-gray-600">
          {profile.valueStatement}
        </p>

        {profile.status ? (
          <p className="mt-4 text-sm text-gray-500">{profile.status}</p>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {profile.resumeUrl ? (
            <a href={profile.resumeUrl} className={outlineButton}>
              Résumé (PDF)
            </a>
          ) : null}
          <a
            href={linkedin.href}
            target="_blank"
            rel="noreferrer"
            className={outlineButton}
          >
            <Linkedin aria-hidden size={18} strokeWidth={1.5} color="currentColor" />
            Message me on {linkedin.label}
          </a>
          <a
            href={github.href}
            target="_blank"
            rel="noreferrer"
            aria-label={github.label}
            className={cx([
              "inline-flex",
              "items-center",
              "justify-center",
              "w-[44px]",
              "h-[44px]",
              "rounded-full",
              "text-accent-base",
              "hover:text-accent-dark",
              "transition-colors",
              "duration-300",
              focusRing,
            ])}
          >
            <GitHub aria-hidden size={24} strokeWidth={1.5} color="currentColor" />
          </a>
        </div>

        {profile.labUrl ? (
          <p className="mt-8 text-sm">
            <Link to={profile.labUrl} className={textLink}>
              Play with the original full-page scroller
            </Link>
          </p>
        ) : null}
      </section>

      <nav
        aria-label="More about Eric"
        className={cx(["border-t", "border-gray-100", "pt-10", "pb-16"])}
      >
        <ul className={cx(["grid", "gap-6", "sm:grid-cols-2"])}>
          {proofLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={cx([
                  "flex",
                  "items-center",
                  "justify-between",
                  "rounded-lg",
                  "border",
                  "border-gray-100",
                  "hover:border-accent-base",
                  "p-6",
                  "text-lg",
                  "text-gray-700",
                  "transition-colors",
                  "duration-300",
                  focusRing,
                ])}
              >
                {label}
                <ArrowRight
                  aria-hidden
                  size={20}
                  strokeWidth={1.5}
                  className="text-accent-base"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
