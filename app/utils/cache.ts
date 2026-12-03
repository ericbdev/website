/**
 * For pages built only from the bundled profile, which can't change between
 * deploys. Browsers revalidate (max-age=0); Vercel's CDN keeps the page for a
 * day (s-maxage) and serves it while refreshing for a week after
 * (stale-while-revalidate). Each deploy starts with a fresh CDN cache, so an
 * edit is live as soon as it ships.
 */
export const CDN_CACHE = {
  "Cache-Control":
    "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
};
