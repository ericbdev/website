import type { LinksFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteError,
} from "@remix-run/react";
import type { ReactNode } from "react";
import cx from "classnames";

import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { ErrorPage, NotFound } from "~/components/NotFound";
import { SELECTORS_MAIN } from "~/config/domSelectors";
import { focusRing } from "~/config/ui";
import { site } from "~/data/profile.server";
import stylesheet from "./tailwind.css";

// What every page shares: the footer links, and the name and headline the
// meta and the Person node use. Read once per document; client navigations
// don't refetch it.
export const loader = () => json({ site });

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
];

// The skip link: an outline button, shown at the top left while focused.
const skipLinkClassNames = cx([
  "sr-only",
  "focus:not-sr-only",
  "focus:fixed",
  "focus:left-4",
  "focus:top-4",
  "focus:z-skip",
  "focus:inline-flex",
  "focus:items-center",
  "focus:min-h-[44px]",
  "focus:px-6",
  "focus:rounded-full",
  "focus:border-[1.5px]",
  "focus:border-accent-base",
  "focus:bg-white",
  "focus:text-accent-dark",
  focusRing,
]);

// The page shell, shared by the app and the root error boundary so an
// unexpected error still shows the header and footer.
function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        {/* Lets CSS tell "JS will run" apart from no-JS before hydration. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <div
          id={SELECTORS_MAIN.ROOT}
          className="relative z-10 flex min-h-screen w-full flex-col"
        >
          <div
            id={SELECTORS_MAIN.SITE_ROOT}
            className="relative z-10 flex flex-1 flex-col"
          >
            {/* First stop for keyboard users: past the header to the page. */}
            <a
              href={`#${SELECTORS_MAIN.MAIN}`}
              className={skipLinkClassNames}
            >
              Skip to content
            </a>
            <Header />

            <main
              id={SELECTORS_MAIN.MAIN}
              tabIndex={-1}
              className="flex flex-1 flex-col outline-none"
            >
              {children}
            </main>
            <ScrollRestoration />
          </div>
          <Footer />
        </div>
        <div
          id={SELECTORS_MAIN.SITE_PORTAL}
          className="absolute left-0 top-0 z-20"
        />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <Document>
      <Outlet />
    </Document>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <Document>
      {notFound ? <NotFound /> : <ErrorPage />}
    </Document>
  );
}
