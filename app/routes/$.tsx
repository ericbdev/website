import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";

import { NotFound, notFoundMeta } from "~/components/NotFound";

// Any path no other route matches. The 404 status keeps the "not found" page
// out of search results and makes a mistyped shared link visible to checkers.
export const loader: LoaderFunction = () => json(null, { status: 404 });

export const meta: MetaFunction = ({ location }) =>
  notFoundMeta(location.pathname);

export default NotFound;
