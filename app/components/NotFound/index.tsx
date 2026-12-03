import { Link } from "@remix-run/react";
import cx from "classnames";

import { textLink } from "~/config/ui";
import { seo } from "~/utils/seo";

/** Meta for any 404: titled, but kept out of search results. */
export const notFoundMeta = (path: string) =>
  seo({
    title: "Page not found",
    description: "That page doesn't exist.",
    path,
    noindex: true,
  });

export function NotFound() {
  return (
    <div
      className={cx([
        "mx-auto",
        "w-full",
        "max-w-screen-lg",
        "px-6",
        "py-24",
        "flex",
        "flex-col",
        "items-start",
        "gap-6",
      ])}
    >
      <p className="text-sm font-medium text-accent-dark">
        404
      </p>
      <h1 className="text-5xl font-light font-display">Page not found</h1>
      <p className="text-gray-500 text-lg">
        That page doesn't exist. Head back home?
      </p>
      <Link
        to="/"
        className={textLink}
      >
        &larr; Back to home
      </Link>
    </div>
  );
}
