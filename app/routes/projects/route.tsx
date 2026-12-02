import type { MetaFunction } from "@remix-run/node";
import { Link } from "@remix-run/react";

import { profile } from "~/data/profile";

const description = `Personal projects by ${profile.name}, ${profile.headline.replace(
  " · ",
  ", "
)}: apps and tools built outside of work.`;

export const meta: MetaFunction = () => [
  { title: "Projects | @ericbdev" },
  { name: "description", content: description },
  { property: "og:title", content: "Projects | @ericbdev" },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:creator", content: "@ericbdev" },
];

const projects = [
  {
    name: "Brew Map",
    description:
      "A personal app for tracking and sharing craft beverage locations — breweries, bars, distilleries — on an interactive map. Built for discovering new spots, rating visits, and sharing favorites with friends.",
    tech: ["React", "TypeScript", "Convex", "Google Maps", "Clerk"],
    url: "https://thebrewmap.app/",
    github: "https://github.com/ericbdev/brew-map-app",
  },
  {
    name: "Topic Model",
    description:
      "An SEO research tool that models the topics behind a search query from its search results. It combines classic NLP (spaCy, TF-IDF, NMF) with embeddings and a language model used as a judge, all checked by an evaluation harness. Measuring live runs let me cut judge calls by 77% with the same results. It's typed Python in a ports-and-adapters layout, with Ruff and ty checks in CI. A FastAPI service and queue workers run on spot EC2 behind a typed OpenAPI contract.",
    tech: [
      "Python",
      "FastAPI",
      "spaCy",
      "AWS Bedrock",
      "OpenAI",
      "React",
      "TypeScript",
      "Terraform",
    ],
  },
  {
    name: "ericbdev.com",
    description:
      "This website — a minimal portfolio and resume site. Serves as a playground for trying out ideas and shipping things outside of work. My favorite part was animating the logotype — picking start and end positions, mapping their x/y coordinates, and transforming the logo between them.",
    tech: ["Remix", "React", "TypeScript", "Tailwind CSS"],
    url: "https://ericbdev.com",
    github: "https://github.com/ericbdev/website",
    showGithub: true,
    // The original full-page scroller, kept as a standalone exercise.
    triangulation: "/projects/ericbdev/triangulation",
  },
];

export default function Component() {
  return (
    <div className="mx-auto max-w-screen-lg px-6 py-16">
      <h1 className="leading-tight text-6xl font-light font-display mb-12">
        Projects
      </h1>

      <p className="text-lg leading-relaxed text-gray-700 mb-14">
        Things I build outside of work — mostly to scratch my own itch, learn
        something new, or both.
      </p>

      <div className="flex flex-col gap-10">
        {projects.map((project) => (
          <div
            key={project.name}
            className="border border-gray-100 rounded-lg p-6"
          >
            <h2 className="text-2xl font-light font-display text-accent-dark mb-3">
              {project.name}
            </h2>
            <p className="text-base leading-relaxed text-gray-600 mb-5">
              {project.description}
            </p>
            <ul className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="px-3 py-1 rounded-full border-[1.5px] border-accent-base text-accent-dark text-sm font-medium"
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="flex gap-4">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent-base hover:text-accent-dark transition-colors duration-300 underline underline-offset-2 text-sm"
                >
                  Visit site
                </a>
              )}
              {"showGithub" in project && project.showGithub && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent-base hover:text-accent-dark transition-colors duration-300 underline underline-offset-2 text-sm"
                >
                  GitHub
                </a>
              )}
              {"triangulation" in project && project.triangulation && (
                <Link
                  to={project.triangulation}
                  className="text-accent-base hover:text-accent-dark transition-colors duration-300 underline underline-offset-2 text-sm"
                >
                  Logo triangulation
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
