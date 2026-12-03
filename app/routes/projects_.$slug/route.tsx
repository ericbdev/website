import type {
  HeadersFunction,
  LoaderFunctionArgs,
  MetaFunction,
} from "@remix-run/node";
import { json } from "@remix-run/node";
import {
  isRouteErrorResponse,
  Link,
  useLoaderData,
  useRouteError,
} from "@remix-run/react";
import { ArrowLeft, Linkedin } from "react-feather";

import { NotFound, notFoundMeta } from "~/components/NotFound";
import { Tags } from "~/components/Tags";
import { caseStudies, decisionText, kindLabels, profile } from "~/data/profile";
import { CDN_CACHE } from "~/utils/cache";
import { absoluteUrl, PERSON_ID, seo } from "~/utils/seo";

import { figures } from "./figures";

const find = (slug?: string) => caseStudies.find((p) => p.slug === slug);

// The profile is bundled, so the loader only checks the slug: an unknown
// one is a real 404, and the page reads the case study from the profile
// rather than shipping it twice in the HTML.
export const loader = ({ params }: LoaderFunctionArgs) => {
  if (!find(params.slug)) {
    throw new Response(null, { status: 404, statusText: "Not Found" });
  }
  return json({ slug: params.slug as string }, { headers: CDN_CACHE });
};

export const headers: HeadersFunction = ({ loaderHeaders, errorHeaders }) =>
  errorHeaders ? {} : loaderHeaders;

export const meta: MetaFunction<typeof loader> = ({ data, location }) => {
  const project = find(data?.slug);
  if (!project) return notFoundMeta(location.pathname);

  const path = `/projects/${project.slug}`;
  return [
    ...seo({
      title: project.name,
      description: `${project.outcome} ${project.intro}`,
      path,
      type: "article",
      image: {
        src: `/og/${project.slug}.png`,
        alt: `${project.name}: ${project.outcome}`,
      },
    }),
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.name,
        headline: project.outcome,
        description: project.intro,
        url: absoluteUrl(path),
        author: { "@id": PERSON_ID },
        keywords: project.tags?.join(", "),
        ...(project.href ? { sameAs: project.href } : {}),
      },
    },
  ];
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-base";
const textLink = `text-accent-base hover:text-accent-dark transition-colors duration-300 underline underline-offset-2 ${focusRing}`;
const outlineButton = `inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full border-[1.5px] border-accent-base text-accent-dark hover:bg-accent-base hover:text-white transition-colors duration-300 ${focusRing}`;
const sectionTitle = "text-2xl font-light font-display text-accent-dark";

export default function Component() {
  const { slug } = useLoaderData<typeof loader>();
  const index = caseStudies.findIndex((p) => p.slug === slug);
  const project = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const Figure = figures[project.slug];
  const { linkedin } = profile.links;

  return (
    <article className="mx-auto w-full max-w-screen-md px-6 py-16">
      <Link
        to="/projects"
        className={`inline-flex items-center gap-1 text-sm ${textLink}`}
      >
        <ArrowLeft aria-hidden size={16} strokeWidth={1.5} />
        Projects
      </Link>

      <header className="mt-10">
        <p className="text-sm text-gray-500">{kindLabels[project.kind]}</p>
        <h1 className="mt-2 leading-tight text-4xl sm:text-5xl md:text-6xl font-light font-display">
          {project.name}
        </h1>
        <p className="mt-6 max-w-[48ch] text-lg md:text-xl leading-relaxed text-gray-700">
          {project.outcome}
        </p>
      </header>

      <dl className="mt-10 grid gap-x-8 gap-y-2 md:grid-cols-[6rem_1fr]">
        <dt className="text-sm text-gray-500 md:pt-0.5">Context</dt>
        <dd className="mb-4 leading-relaxed text-gray-600 md:mb-2">
          {project.intro}
        </dd>
        <dt className="text-sm text-gray-500 md:pt-0.5">Role</dt>
        <dd className="leading-relaxed text-gray-600">{project.role}</dd>
      </dl>

      <section aria-labelledby="decisions" className="mt-14">
        <h2 id="decisions" className={sectionTitle}>
          Decisions
        </h2>
        <ol className="mt-6 flex flex-col gap-4">
          {project.decisions.map((decision) => (
            <li
              key={decision.choice}
              className="max-w-[65ch] border-l-[1.5px] border-accent-base pl-4 leading-relaxed text-gray-600"
            >
              {decisionText(decision)}
            </li>
          ))}
        </ol>
        {project.also ? (
          <ul className="mt-6 flex max-w-[65ch] flex-col gap-2 text-gray-600">
            {project.also.map((line) => (
              <li key={line} className="leading-relaxed">
                {line}
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {Figure ? (
        <figure className="mt-14">
          <Figure id={`${project.slug}-figure`} {...project.figure} />
          <figcaption className="mt-4 text-center text-sm text-gray-500">
            {project.figure.title}
          </figcaption>
        </figure>
      ) : null}

      <section aria-labelledby="links" className="mt-14">
        <h2 id="links" className={sectionTitle}>
          Links and tags
        </h2>
        <ul className="mt-6 flex flex-col gap-2">
          {project.href ? (
            <li>
              <a href={project.href} target="_blank" rel="noreferrer" className={textLink}>
                {new URL(project.href).host}
              </a>
            </li>
          ) : null}
          {project.github ? (
            <li>
              <a href={project.github} target="_blank" rel="noreferrer" className={textLink}>
                Source on GitHub
              </a>
            </li>
          ) : null}
          {project.links?.map(({ label, href }) => (
            <li key={href}>
              <Link to={href} className={textLink}>
                {label}
              </Link>
            </li>
          ))}
          {project.kind === "work" ? (
            <li>
              <Link to="/about#about-experience" className={textLink}>
                Where it fits in my experience
              </Link>
            </li>
          ) : null}
          {project.private ? (
            <li className="text-gray-600">{project.private}</li>
          ) : null}
        </ul>
        {project.tags ? <Tags items={project.tags} className="mt-6" /> : null}
      </section>

      <nav aria-label="Next steps" className="mt-16 flex flex-col gap-6 border-t border-gray-100 pt-10">
        <a
          href={linkedin.href}
          target="_blank"
          rel="noreferrer"
          className={`self-start ${outlineButton}`}
        >
          <Linkedin aria-hidden size={18} strokeWidth={1.5} />
          Message me on {linkedin.label}
        </a>
        {next.slug !== project.slug ? (
          <Link
            to={`/projects/${next.slug}`}
            prefetch="intent"
            className={`block rounded-lg border-[1.5px] border-gray-300 p-6 transition-colors duration-300 hover:border-accent-base ${focusRing}`}
          >
            <span className="text-sm text-gray-500">Next case study</span>
            <span className="mt-2 block text-2xl font-light font-display text-accent-dark">
              {next.name}
            </span>
            <span className="mt-2 block leading-relaxed text-gray-600">
              {next.outcome}
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return (
    <div className="mx-auto max-w-screen-lg px-6 py-24">
      <h1 className="text-5xl font-light font-display">Something went wrong</h1>
    </div>
  );
}
