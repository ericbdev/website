import type { HeadersFunction, MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import cx from "classnames";

import { Tags } from "~/components/Tags";
import { card, cardHover, pageShell, pageTitle, textLink } from "~/config/ui";
import { caseStudies, profile, projectLabel, projects } from "~/data/profile";
import type { Project } from "~/data/profile";
import { CDN_CACHE } from "~/utils/cache";
import { headlineText, seo } from "~/utils/seo";

const description = `Case studies by ${profile.name}, ${headlineText}: ${caseStudies
  .map(({ name }) => name)
  .join(", ")}.`;

export const meta: MetaFunction = () =>
  seo({ title: "Projects", description, path: "/projects" });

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
function CardBody({ project, to }: { project: Project; to?: string }) {
  return (
    <>
      <p className="text-sm text-gray-500">{projectLabel(project)}</p>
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
        {project.outcome ?? project.intro}
      </p>
      {project.tags ? <Tags items={project.tags} className="mt-5" /> : null}
    </>
  );
}

export default function Component() {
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
        {projects.map((project) => {
          const external = project.github ?? project.href;
          return (
            <li key={project.slug} className="flex">
              {project.detail === false ? (
                // Link-only: no page of its own, so the card isn't a link.
                <div className={plainCard}>
                  <CardBody project={project} />
                  {external ? (
                    // Padded to a 24px target, like the About links.
                    <a
                      href={external}
                      target="_blank"
                      rel="noreferrer"
                      className={cx("mt-4 inline-block self-start py-1 text-sm", textLink)}
                    >
                      {project.meta ?? "Visit"}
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
          );
        })}
      </ul>
    </div>
  );
}
