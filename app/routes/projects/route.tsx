import type { HeadersFunction, MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";

import { Tags } from "~/components/Tags";
import { kindLabels, profile, projects } from "~/data/profile";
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

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-base";

const textLink =
  "text-accent-base hover:text-accent-dark transition-colors duration-300 underline underline-offset-2 text-sm";

/** What a reader scans first: whose work it is, its name, what came of it. */
function CardBody({ project }: { project: Project }) {
  return (
    <>
      <p className="text-sm text-gray-500">{kindLabels[project.kind]}</p>
      <h2 className="mt-2 text-2xl font-light font-display text-accent-dark">
        {project.name}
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
    <div className="mx-auto max-w-screen-lg px-6 py-16">
      <h1 className="leading-tight text-6xl font-light font-display mb-12">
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
              <div className="flex w-full flex-col rounded-lg border border-gray-100 p-6">
                <CardBody project={project} />
                {project.github ?? project.href ? (
                  <a
                    href={project.github ?? project.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-5 self-start ${textLink}`}
                  >
                    {project.meta ?? "Visit"}
                  </a>
                ) : null}
              </div>
            ) : (
              <Link
                to={`/projects/${project.slug}`}
                prefetch="intent"
                className={`group flex w-full flex-col rounded-lg border-[1.5px] border-gray-300 p-6 transition-colors duration-300 hover:border-accent-base ${focusRing}`}
              >
                <CardBody project={project} />
                <span className="mt-auto pt-5 text-sm text-accent-dark underline-offset-2 group-hover:underline">
                  Read the case study
                </span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
