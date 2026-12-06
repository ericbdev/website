import type { MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import cx from "classnames";
import { ArrowRight, GitHub, Linkedin } from "react-feather";

import { LogoFull } from "~/components/Logo/LogoFull";
import { SELECTORS_HOME } from "~/config/domSelectors";
import { card, cardHover, focusRing, iconLink, outlineButton } from "~/config/ui";
import { home } from "~/data/profile.server";
import { personJsonLd, seo, siteFrom } from "~/utils/seo";
import { useSite } from "~/hooks/useSite";

import { LogoFlight } from "./LogoFlight";

export const loader = () => json(home);

export const meta: MetaFunction<typeof loader> = ({ data, matches }) => {
  const site = siteFrom(matches);
  if (!site || !data) return [];
  return [
    ...seo({ site, description: data.description, path: "/", type: "profile" }),
    personJsonLd(site),
  ];
};

const proofLinkClassNames = cx([
  "flex",
  "items-center",
  "justify-between",
  card,
  cardHover,
  "text-lg",
  "text-gray-700",
  focusRing,
]);

const proofLinks = [
  { to: "/projects", label: "Selected work" },
  { to: "/about", label: "Experience and skills" },
];

export default function Component() {
  const { approach, status, resumeUrl } = useLoaderData<typeof loader>();
  const site = useSite();
  if (!site) return null;
  const { linkedin, github } = site.links;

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
          {site.name}
        </h1>

        <p className="mt-3 text-lg md:text-xl text-accent-dark">
          {site.headline}
        </p>

        <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-gray-600">
          {site.valueStatement}
        </p>

        {approach ? (
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-gray-600">
            {approach}
          </p>
        ) : null}

        {status ? (
          <p className="mt-4 text-sm text-gray-500">{status}</p>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {resumeUrl ? (
            <a href={resumeUrl} className={outlineButton}>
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
              iconLink,
              "text-accent-base",
              "hover:text-accent-dark",
            ])}
          >
            <GitHub aria-hidden size={24} strokeWidth={1.5} color="currentColor" />
          </a>
        </div>

      </section>

      <nav
        aria-labelledby="home-more"
        className={cx(["border-t", "border-gray-100", "pt-10", "pb-16"])}
      >
        {/* For screen-reader heading navigation; the cards say the rest. */}
        <h2 id="home-more" className="sr-only">
          More about Eric
        </h2>
        <ul className={cx(["grid", "gap-6", "sm:grid-cols-2"])}>
          {proofLinks.map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className={proofLinkClassNames}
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
