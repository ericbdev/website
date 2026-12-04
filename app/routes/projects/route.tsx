import type { HeadersFunction, MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";
import cx from "classnames";

import { Tags } from "~/components/Tags";
import { textLink } from "~/config/ui";
import { profile, projectLabel, projects } from "~/data/profile";
import type { Project } from "~/data/profile";
import { CDN_CACHE } from "~/utils/cache";
import { seo } from "~/utils/seo";

const description = `Case studies by ${profile.name}, ${profile.headline.replace(
  " · ",
  ", "
)}: ${projects
  .filter(({ detail }) => detail !== false)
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
const card = cx([
  "flex",
  "w-full",
  "flex-col",
  "rounded-lg",
  "border-[1.5px]",
  "border-gray-300",
  "p-6",
]);
const linkCard = cx([
  card,
  "group",
  "relative",
  "transition-colors",
  "duration-300",
  "hover:border-accent-base",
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
    <div className="mx-auto w-full max-w-screen-lg px-4 py-16">
      <h1 className="leading-tight text-5xl md:text-6xl font-light font-display mb-12">
        Projects
      </h1>

      <p className="max-w-[60ch] text-lg leading-relaxed text-gray-700 mb-14">
        Case studies from my work and my own products: what came of each,
        the decisions behind it, and how it fits together.
      </p>

      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug} className="flex">
            {project.detail === false ? (
              // Link-only: no page of its own, so the card isn't a link.
              <div className={card}>
                <CardBody project={project} />
                {project.github ?? project.href ? (
                  <a
                    href={project.github ?? project.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-5 self-start text-sm ${textLink}`}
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
        ))}
      </ul>
    </div>
  );
}
