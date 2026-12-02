# Working on ericbdev.com

Eric Bright's portfolio and résumé site: Remix 2, React 18, TypeScript,
Tailwind 3, deployed on Vercel (every push gets a preview). This file
records how Eric likes work done here. Read it before planning, and keep
it current when a new preference or decision comes up.

## Commands

| Task | Command |
|---|---|
| Build | `npx remix build` (`yarn build` refuses to run when the local Node isn't the 26.x that `engines` pins) |
| Serve a build | `PORT=3311 npx remix-serve build/index.js` |
| Typecheck | `yarn typecheck` (must pass) |
| Lint | `yarn lint` (must pass) |
| Render a CV | `node .claude/skills/cv-cover-letter/render.mjs <application.json> [outDir]` (must stay ≤ 2 pages) |

There are no unit tests. Verify in a real browser (below).

## Where things live

- **`app/data/profile.json` is the single source of profile data** for the
  site *and* the PDF résumé: name, headline, value statement, approach,
  location, links, skills, experience, education, projects.
  `app/data/profile.ts` types it, so the typecheck fails if it drifts.
  - The **site's wording is canonical.** Change the JSON only when the site
    should change too.
  - Markers: `"cv": false` is site-only, `"site": false` is CV-only,
    `"cvCondensed": true` prints a company as one line on the CV, and
    `extraBullets` are CV-only reserves for tailoring.
  - One-off tailoring for a job application goes in
    `.applications/*.json` (git-ignored), never in the shared profile.
- **`DESIGN.md`** is the design system, drawn from the wordmark. Its tracker
  lists what doesn't match yet; tick it as items land.
- **Home** (`app/routes/_index/`) has the hero and `LogoFlight.tsx`, the
  scroll-linked logo flight.
- **`/projects/ericbdev/triangulation`** keeps the original scroll-jacked
  home page as a standalone exercise. It's self-contained, deliberately
  exempt from the motion rules, and must not be "fixed" or deleted.

## Eric's preferences

These came out of real feedback. Don't relitigate them; ask if one seems to
conflict with a new request.

**Positioning and voice**
- Headline: **Principal Software Engineer · Full Stack**. Blurb: *"I'm a
  full stack engineer who brings ideas to life from first principles."*
  Don't lead with frontend platform, design systems or "templates"; that's
  who he was years ago.
- Ground every claim in the profile, the CV or Eric's own words. Never
  invent a metric, title or scope. When content is thin, ask.
- Copy is plain, specific and short.

**Contact**
- LinkedIn is the contact route. **No email links, `mailto:`, email
  addresses or contact forms** anywhere on the site, and no phone or email
  in any public PDF.

**Design** (details in `DESIGN.md`)
- Light, rounded and airy, like the monoline wordmark. **Dense blocks don't
  match**: no bold headings, no filled panels, no shadows.
- **Keep the teal** (`accent-base`, `accent-dark`). Teal contrast below WCAG
  AA is an accepted choice. Don't swap in a darker "accessible" teal;
  everything else should still pass accessibility checks.
- Outlines over fills: small outlined controls (pills, tags) use
  `border-[1.5px]`; link cards use a 1.5px `gray-300` border; plain
  containers keep a 1px hairline. Feather icons at `strokeWidth={1.5}`.
- Display type is light (`font-light`); body is normal; medium is the
  ceiling.

**Craft**
- **Keep the craft, change the stage.** When something Eric built gets in
  the way (like the scroll-jacked logo), move it somewhere it can be enjoyed
  instead of deleting it, and make the new version show off the same skill.
- Motion is the logo's job: transform-only, linked to native scroll, never
  intercepting input, with a static fallback for reduced motion and no-JS.

## How to work

### Tickets
Issues are the plan. Keep them current as decisions change. Each one has:
1. **Problem**, verified against the code and a real build (file:line
   references, measured numbers), not assumed.
2. **Decisions** made up front, so the work isn't blocked on them. When Eric
   overrules one, update the ticket.
3. **Proposal / tasks**, each small enough to be one reviewable commit,
   naming the files involved.
4. **Exit criteria**, each with *how to check it* (a command, a screenshot,
   a measurement). Tick a box only after verifying it, and note where a
   measurement came from.
5. **Dependencies** and **Out of scope**, including things decided against.

Groom lightly: tick what's verified, reword criteria that conflict with
decisions (e.g. accepted teal contrast), and drop stale problems.

### Verification
Check changes in a production build, not just the typecheck:
- Playwright screenshots at **1280×800** and **390×844** (and 320px wide for
  overflow): the hero's name, headline, blurb and actions are visible
  without scrolling.
- Behaviour, not just looks: one wheel tick scrolls normally, PageDown
  works, the logo lands exactly in the header slot, reduced motion and
  no-JS fall back cleanly, and there are no console errors.
- axe and Lighthouse (mobile) on `/`, `/about` and `/projects`. Expect only
  the accepted teal `color-contrast` findings.
- For refactors, diff the rendered text and links of each page before and
  after; they should match.
- After a profile change, render the CV and check it's ≤ 2 pages, with no
  stranded headings.
- Report what was measured, and say plainly when something wasn't checked.

## Git

- Push only to the branch you were given, or branches Eric approved. Ask
  before pushing new branches, opening or closing PRs, or rewriting history
  anyone else might have.
- Commits are atomic and explain *why*, in plain sentences. Reference
  issues with `Closes #n` on the commit or PR that finishes them. Don't
  close an issue by hand before its PR merges.
- **Avoid churn.** Don't remove and re-add a dependency (it rewrites
  `yarn.lock`), and don't ship "add X, then remove X" sequences; fold
  corrections into the commit they correct before review.
- **PR stacks** for larger work, ordered so every layer is safe on its own:
  1. Foundation: type and lint fixes, landmarks; no behaviour change.
  2. Design system and docs.
  3. Data and model changes (e.g. the shared profile).
  4. **Preserve before you remove:** move or copy anything worth keeping
     before the layer that deletes it.
  5. The feature itself.

  Every layer must pass typecheck, lint and build, and be checked in a
  browser. Build the stack from final file states rather than replaying
  history, and confirm the top layer matches the agreed result
  (`git diff --stat <old-branch> <top-layer>`), explaining any intended
  difference. Each PR targets the branch below it; retarget to `main` as
  the lower ones merge.
- Watch the PR after pushing: CI (Vercel), review comments and merge
  conflicts.

## Environment notes

- The `fontsource` CSS imports in `app/root.tsx` aren't bundled by the
  Remix compiler, so the live site renders in `system-ui`. See the open
  font decision in `DESIGN.md`.
- Vercel previews sit behind Vercel's login; verify locally instead.
