import { useRouteLoaderData } from "@remix-run/react";

import type { loader as rootLoader } from "~/root";

/**
 * The site data from the root loader: name, headline and links. Undefined
 * only if the root loader itself failed, as in the root error boundary.
 */
export const useSite = () => useRouteLoaderData<typeof rootLoader>("root")?.site;
