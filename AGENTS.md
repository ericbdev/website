# Working on ericbdev.com

How Eric likes work done on his portfolio site: decisions and methodology
that aren't visible in the code or config. Read it before planning, and
keep it current when a new preference or decision comes up. Don't repeat
here anything the repo already says (stack, scripts, paths, types).

## Decisions that shape the code

- **One profile, site wording wins.** `app/data/profile.json` feeds both the
  site and the PDF résumé. Change it only when the site should change too;
  one-off tailoring for a job application goes in the git-ignored
  `.applications/*.json`, never in the shared profile.
- **The CV inherits from the site.** Whether it renders as JSX or a PDF,
  every sentence comes from `profile.json`. The CV summary and cover-letter
  framing are the About intro (`valueStatement`, `approach`, `about`); the
  CV never carries a story the site doesn't tell. CV-only material is
  limited to the verified reserves (`extraBullets`, `extraSkills`) and
  links marked `"site": false`; an application can also pick site-only
  projects by slug (`cvProjects`).
- **The profile reaches pages through loaders.** Only
  `app/data/profile.server.ts` imports `profile.json`; each route's loader
  sends just what the page renders, worded for the site. That keeps
  CV-only material (`extraBullets`, `extraSkills`, `metaHref`, the `cv`
  markers) and the profile checks out of the browser. Shared bits (name,
  headline, links) come from the root loader: `useSite()` in components,
  `siteFrom(matches)` in `meta`. `app/data/profile.ts` holds only types and
  pure helpers, so it's safe to import anywhere.
- **Code is grouped by kind.** Hooks go in `app/hooks/`, one `useX.ts`
  each, as named exports; shared components in `app/components/`;
  `app/utils/` is for plain functions only. A small hook that is private to
  one component (not exported) can stay in that component's file.
- Naming: give names built on `Of`/`For` both sides (`HandlerForRequest`); member functions like `registry.ownerOf(id)` are exempt. When naming or renaming an identifier, or before finalizing a code diff, follow `.claude/skills/naming-hygiene/SKILL.md`.
- **`DESIGN.md` is the design system.** Follow it, and tick its tracker as
  items land.
- **The triangulation page is deliberate.** It keeps the original
  scroll-jacked home page as a standalone exercise, exempt from the motion
  rules. Don't "fix" or delete it.

## Eric's preferences

These came out of real feedback. Don't relitigate them; ask if one seems to
conflict with a new request.

**Positioning and voice**
- Headline: **Principal Software Engineer · Full Stack**. Blurb: *"I'm a
  full stack engineer who brings ideas to life from first principles."*
  Don't lead with frontend platform, design systems or "templates"; that's
  who he was years ago. Breaking up the legacy React monolith is the
  exception: tell it as an architecture migration that shows his
  JavaScript, not as platform or design-system work.
- Ground every claim in the profile, the CV or Eric's own words. Never
  invent a metric, title or scope. When content is thin, ask.
- Copy is plain, specific and short.
- Eric is Canadian: write Canadian English. "Math", never "maths";
  "centre" and "colour", but "-ize" ("realize").
- Work is listed under its company and product (Siteimprove ·
  MarketMuse, via `company` and `product`). Siteimprove acquired
  MarketMuse in 2024: work from 2024 on is plain Siteimprove, with no
  "— MarketMuse" role suffix and no `product`; earlier work keeps
  MarketMuse. What stays out is anything
  that could be IP: internal service names, real architecture and
  internals. Diagrams of work are generic. Keep the service template
  vague, with no team counts or internals.
- Topic Model is Eric's own tool and IP; its source is private. Brew Map's
  source is private too, and it has no active users: he built it to plan
  trips and track his own visits. Don't claim users or link a repo.

**Contact**
- LinkedIn is the contact route. **No email links, `mailto:`, email
  addresses or contact forms** anywhere on the site, and no phone or email
  in any public PDF.

**Design** (details in `DESIGN.md`)
- Light, rounded and airy, like the monoline wordmark. **Dense blocks don't
  match**: no bold headings, no filled panels, no shadows.
- **Keep the teal.** Teal contrast below WCAG AA is an accepted choice.
  Don't swap in a darker "accessible" teal; everything else should still
  pass accessibility checks.
- Outlines over fills, with small controls a touch heavier than hairlines
  so they hold their own next to the wordmark.
- Diagrams are drawn in **dark teal** (`accent-dark`), monoline, as inline
  SVG with real text labels.

**Craft**
- **Keep the craft, change the stage.** When something Eric built gets in
  the way (like the scroll-jacked logo), move it somewhere it can be enjoyed
  instead of deleting it, and make the new version show off the same skill.
- Eric designed every character of the wordmark and has the full alphabet
  in that style. Treat his lettering as part of the identity, and use his
  own explanation of its shape and scaling logic rather than reverse
  engineering it (#19).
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
Typecheck, lint and build must pass, and the CV must render in ≤ 2 pages,
but that isn't enough. There are no unit tests, so check changes in a
production build in a real browser:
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
- Measure the same checks on a build of the commit the branch started
  from, so a finding is either new or pre-existing, not guessed.
- Report what was measured, and say plainly when something wasn't checked.

## Git

- Push only to the branch you were given, or branches Eric approved, and
  open its PR as a **draft**; Eric marks it ready. Ask before pushing new
  branches, closing PRs or rewriting history anyone else might have.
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

## Gotchas

- `package.json` pins Node 26. On another Node, set `YARN_IGNORE_ENGINES=1`
  for `yarn` scripts.
- `yarn remove` re-resolves unrelated lockfile entries. To drop a
  dependency, delete its `yarn.lock` entry by hand and confirm with
  `yarn install --frozen-lockfile`.
- `yarn validate` runs typecheck, lint and build. Don't name a script
  `check`: `yarn check` is a Yarn 1 built-in and silently runs instead.
- Remix caches CSS in `.cache`: after editing `tailwind.config.ts`,
  `rm -rf .cache` before building, or the old classes ship.
- A local `origin/main` can be stale; `git fetch origin main` before using
  it as a baseline.
- Vercel previews sit behind Vercel's login; verify locally instead.
- Link-preview images are static. After changing a project's name,
  outcome or kind, rerun `node scripts/og-images.mjs` and commit the PNGs.
