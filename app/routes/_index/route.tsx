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
  "focus-visible:outline-accent-ink",
]);

const buttonBase = cx([
  "inline-flex",
  "items-center",
  "justify-center",
  "gap-2",
  "min-h-[44px]",
  "px-5",
  "rounded",
  "font-bold",
  "motion-safe:transition-colors",
  "motion-safe:duration-150",
  focusRing,
]);

const primaryButton = cx([
  buttonBase,
  "flex-1",
  "sm:flex-none",
  "bg-accent-ink",
  "text-white",
  "hover:bg-gray-900",
]);

const secondaryButton = cx([
  buttonBase,
  "border-2",
  "border-accent-ink",
  "text-accent-ink",
  "hover:bg-accent-ink",
  "hover:text-white",
]);

const proofLinks = [
  { to: "/projects", label: "Selected work" },
  { to: "/about", label: "Experience and skills" },
];

export default function Component() {
  const { linkedin, github } = profile.links;
  // LinkedIn is the contact route. It leads until the résumé PDF exists (#7).
  const linkedinClass = profile.resumeUrl ? secondaryButton : primaryButton;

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
          "py-10",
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
            "mb-8",
          ])}
        />

        <h1
          id="home-title"
          className={cx([
            "font-display",
            "font-bold",
            "leading-tight",
            "text-[2rem]",
            "md:text-[2.75rem]",
          ])}
        >
          {profile.name}
        </h1>

        <p
          className={cx([
            "mt-2",
            "text-lg",
            "md:text-xl",
            "font-bold",
            "text-accent-ink",
          ])}
        >
          {profile.headline}
        </p>

        <p
          className={cx([
            "mt-4",
            "max-w-[40ch]",
            "text-lg",
            "md:text-xl",
            "leading-relaxed",
            "text-gray-700",
          ])}
        >
          {profile.valueStatement}
        </p>

        {profile.status ? (
          <p className="mt-3 text-sm text-gray-600">{profile.status}</p>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {profile.resumeUrl ? (
            <a href={profile.resumeUrl} className={primaryButton}>
              Résumé (PDF)
            </a>
          ) : null}
          <a
            href={linkedin.href}
            target="_blank"
            rel="noreferrer"
            className={linkedinClass}
          >
            <Linkedin aria-hidden size={18} color="currentColor" />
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
              "rounded",
              "text-gray-700",
              "hover:text-accent-ink",
              "motion-safe:transition-colors",
              "motion-safe:duration-150",
              focusRing,
            ])}
          >
            <GitHub aria-hidden size={24} color="currentColor" />
          </a>
        </div>

        {profile.logoWriteupUrl ? (
          <p className="mt-6 text-sm">
            <Link
              to={profile.logoWriteupUrl}
              className={cx(["text-gray-600", "underline", focusRing])}
            >
              How the logo animation works →
            </Link>
          </p>
        ) : null}
      </section>

      <nav
        aria-label="More about Eric"
        className={cx(["border-t", "border-gray-100", "pt-8", "pb-16"])}
      >
        <ul className={cx(["grid", "gap-4", "sm:grid-cols-2"])}>
          {proofLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={cx([
                  "group",
                  "flex",
                  "items-center",
                  "justify-between",
                  "min-h-[44px]",
                  "rounded-lg",
                  "border",
                  "border-gray-200",
                  "p-5",
                  "font-display",
                  "font-bold",
                  "text-lg",
                  "hover:border-accent-ink",
                  "motion-safe:transition-colors",
                  "motion-safe:duration-150",
                  focusRing,
                ])}
              >
                {label}
                <ArrowRight
                  aria-hidden
                  size={20}
                  className="text-accent-ink"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
