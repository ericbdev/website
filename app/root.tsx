import type { LinksFunction } from "@remix-run/node";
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

import { Header } from "~/containers/Header";
import { Footer } from "~/components/Footer";
import { ErrorPage, NotFound } from "~/components/NotFound";
import { SELECTORS_MAIN } from "~/config/domSelectors";
import { focusRing } from "~/config/ui";
import stylesheet from "./tailwind.css";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
];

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
          className={cx(["relative", "flex", "flex-col", "min-h-screen", "w-full", "z-10"])}
        >
          <div
            id={SELECTORS_MAIN.SITE_ROOT}
            className={cx(["relative", "z-10", "flex", "flex-col", "flex-1"])}
          >
            {/* First stop for keyboard users: past the header to the page. */}
            <a
              href={`#${SELECTORS_MAIN.MAIN}`}
              className={cx([
                "sr-only",
                "focus:not-sr-only",
                "focus:fixed",
                "focus:left-4",
                "focus:top-4",
                "focus:z-[1002]",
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
              ])}
            >
              Skip to content
            </a>
            <Header />

            <main
              id={SELECTORS_MAIN.MAIN}
              tabIndex={-1}
              className={cx(["flex", "flex-col", "flex-1", "outline-none"])}
            >
              {children}
            </main>
            <ScrollRestoration />
          </div>
          <Footer />
        </div>
        <div
          id={SELECTORS_MAIN.SITE_PORTAL}
          className={cx(["absolute", "top-0", "left-0", "z-20"])}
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
