---
name: cv-cover-letter
description: Tailor Eric Bright's CV and cover letter to a job posting and render both as PDFs in the ericbdev.com style. Use when asked for a resume, CV, cover letter, "why <company>" blurb, or application materials for a specific position (a job URL, posting text, or company + role).
---

# CV and cover letter

Produces a reproducible, tailored CV (2 pages max) and cover letter (1 page) for one position, styled after ericbdev.com: `system-ui` type, the teal accent tokens from `tailwind.config.ts`, and the site's logotype.

## Inputs

- **Position** (required): a job posting URL, the posting text, or a company and role.
- **Contact details**: read from `profile.local.json` next to this file (git-ignored; copy `profile.local.example.json`), or from the `CV_PHONE` and `CV_EMAIL` env vars. Never commit a phone number or personal email. This repo is public.

## Files

| File | What it holds |
| --- | --- |
| `app/data/profile.json` (repo root) | The master profile, **shared with the website** (the home and About pages read it): name, headline, value statement, approach and `about` (the About intro, which is also the CV summary), highlights (site-only), links, skills, experience, education and projects. The site's wording is canonical; change it only when the site should change too. Markers decide where an entry appears: a bullet or link with `"cv": false` is site-only, a link with `"site": false` is CV-only, a company with `"cvCondensed": true` prints as one line under "Earlier roles", `extraBullets` are CV-only extras the site never shows, and `extraSkills` is a CV-only reserve of skills. `app/data/profile.ts` types the file, so `yarn typecheck` fails if it drifts. `bullets` and the two skill tiers (Deep, Working knowledge) are the defaults; `extraBullets` and `extraSkills` are verified extras to swap in when a posting calls for them, through the application's `cv` overrides. Projects print their `intro` and their case-study `decisions`, in the same words as the Projects page; those marked `"cv": false` (the work stories, the Python starter) are left out unless the application lists slugs in `cvProjects` (Python-heavy roles: `["topic-model", "python-starter"]`, plus the Python and NLP terms from `extraSkills`). |
| `example-application.json` | The shape of one application. Copy it per position. |
| `style.css` | Print styles. Keep tokens in step with `tailwind.config.ts`. |
| `render.mjs` | Builds the HTML and PDFs, then checks the page counts. |

## Workflow

1. **Read the posting.** LinkedIn job pages redirect to a public guest URL that can be fetched. LinkedIn profiles cannot be fetched (HTTP 999), so ask the user to paste profile text if needed. Note the responsibilities, required and preferred qualifications, and the company's own phrasing.
2. **Map the posting to evidence.** For each ask, find proof in `app/data/profile.json`. If a strong ask has no evidence, look for it in the commit history (`gh api -X GET search/commits -f q='author:ericbdev <terms>'`), then ask the user. Never invent a metric, scope or title.
3. **Write the application file** at `.applications/<company>-<role>.json` (git-ignored), modelled on `example-application.json`:
   - `company`, `role`, and optionally `headline` and `summary` to retarget the top of the CV. This is where one-off tailoring goes; never edit the shared profile for a single application. Without them, the CV uses the site's headline, and its summary is the About page's intro: the value statement, the approach, then the `about` paragraphs not marked `"cv": false`.
   - `cv`: optional overrides of any `app/data/profile.json` field, for example a reordered `skills` list, or `experience` with the strongest bullets first and swaps from `extraBullets`.
   - `greeting`, `cover` (paragraphs) and `signoff`. `{company}` and `{role}` are filled in for you.
   - `maxResumePages` if a posting asks for one page.
4. **Render:** `node .claude/skills/cv-cover-letter/render.mjs .applications/<file>.json`. It writes the HTML and PDFs to `.applications/<file>/` and exits with code 2 if either document runs over its page limit. Fix an overflow by tightening words or dropping the weakest bullet, never by shrinking the type.
5. **Look at it.** Rasterize each page (`pdftoppm -r 90 -png <pdf> <prefix>`) and check that no heading is stranded at the bottom of a page, no wrapped line starts with a separator dot, and the skills block doesn't split across pages.
6. **Hand over** the two PDFs, plus any short answers the form asks for (see below).

Playwright and Chromium are required. In cloud sessions they're preinstalled; elsewhere run `npm i -g playwright && npx playwright install chromium`, or set `CHROMIUM_PATH`.

## Writing rules

- Plain, specific and first person in the cover letter; terse in the CV. Sentences under about 25 words.
- Lead each role with the bullets that answer the posting. Keep the facts, and change only the order and selection.
- No internal project, repository, client or vendor names. Use generic descriptions instead, such as "an LLM-assisted writing service", "a third-party AI search-visibility integration" or "a retail client". Company names (Siteimprove, MarketMuse, Pixel Union) and platforms (Shopify, BigCommerce) are fine.
- Keep Topic Model high level: what it does, an LLM judge, an evaluation harness, and the 77% figure. Don't describe its method.
- Use numbers only from `app/data/profile.json` or ones the user gives. If a strong bullet lacks a number, ask for one rather than estimating.
- The cover letter opens with the role and one-line fit, maps evidence to the posting's two or three main asks, then closes with what Eric would do first.

## "Why <company>" and short-answer fields

Eric's framing is the About page's, word for word: `headline`, `valueStatement`, `approach` and every `about` paragraph in `app/data/profile.json`, including the site-only one on his roots in graphic design. Don't add framing the site doesn't state; if an application needs a story the site doesn't tell, ask Eric and change the site first. Draw on that intro, add one specific reason this company appeals, and aim for about 80 words unless the field allows more. Flag any claim about the company that wasn't checked against a source.
