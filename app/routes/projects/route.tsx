import type { HeadersFunction, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import cx from "classnames";

import { Tags } from "~/components/Tags";
import { card, cardHover, pageShell, pageTitle, textLink } from "~/config/ui";
import type { ProjectCard } from "~/data/profile";
import { projectList } from "~/data/profile.server";
import { CDN_CACHE } from "~/utils/cache";
import { seo, siteFrom } from "~/utils/seo";

// Cached like the page, so a client-side visit to /projects hits the CDN too.
export const loader = () => json(projectList, { headers: CDN_CACHE });

export const meta: MetaFunction<typeof loader> = ({ data, matches }) => {
  const site = siteFrom(matches);
  if (!site || !data) return [];
  return seo({
    site,
    title: "Projects",
    description: data.description,
    path: "/projects",
  });
};

export const headers: HeadersFunction = () => CDN_CACHE;

// The title is the card's link, and its ::after stretches over the whole
// card, so the card is one click target but a screen reader hears only the
// project name, not every tag. The card draws the focus ring.
const stretchedLink =
  "after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none";
// Every card wears the same border, so the grid reads evenly whatever mix
// of cards it holds; only a card that links somewhere adds a hover.
const plainCard = cx(["flex", "w-full", "flex-col", card]);
const linkCard = cx([
  plainCard,
  cardHover,
  "group",
  "relative",
  "has-[:focus-visible]:outline",
  "has-[:focus-visible]:outline-2",
  "has-[:focus-visible]:outline-offset-2",
  "has-[:focus-visible]:outline-accent-base",
]);

/** What a reader scans first: whose work it is, its name, what came of it. */
function CardBody({ project, to }: { project: ProjectCard; to?: string }) {
  return (
    <>
      <p className="text-sm text-gray-500">{project.label}</p>
      <h2 className="mt-2 text-2xl font-light font-display text-accent-dark">
        {to ? (
          <Link to={to} prefetch="intent" className={stretchedLink}>
            {project.name}
          </Link>
        ) : (
          project.name
        )}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-gray-600">
        {project.summary}
      </p>
      {project.tags ? <Tags items={project.tags} className="mt-5" /> : null}
    </>
  );
}

export default function Component() {
  const { projects } = useLoaderData<typeof loader>();

  return (
    <div className={cx(pageShell, "py-16")}>
      <h1 className={cx(pageTitle, "mb-12")}>
        Projects
      </h1>

      <p className="max-w-[60ch] text-lg leading-relaxed text-gray-700 mb-14">
        Case studies from my work and my own products: what came of each,
        the decisions behind it, and how it fits together.
      </p>

      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug} className="flex">
            {!project.detail ? (
              // Link-only: no page of its own, so the card isn't a link.
              <div className={plainCard}>
                <CardBody project={project} />
                {project.external ? (
                  // Padded to a 24px target, like the About links.
                  <a
                    href={project.external.href}
                    target="_blank"
                    rel="noreferrer"
                    className={cx("mt-4 inline-block self-start py-1 text-sm", textLink)}
                  >
                    {project.external.label}
                  </a>
                ) : null}
              </div>
            ) : (
              <div className={linkCard}>
                <CardBody project={project} to={`/projects/${project.slug}`} />
                <span
                  aria-hidden
                  className="mt-auto pt-5 text-sm text-accent-dark underline-offset-2 group-hover:underline"
                >
                  Read the case study
                </span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
