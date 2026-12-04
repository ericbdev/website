# ericbdev.com: portfolio review and open questions

The site was audited with the portfolio-interview plugin: the source/evidence worker, plus an audit worker on a local build (Chromium at 320–1920 px, axe, no-JS, 404s, metadata). The decisions in `AGENTS.md` were respected: accepted teal, LinkedIn only, triangulation page, private Topic Model and Brew Map source.

**Status:** Eric answered all 17 questions and approved F1–F6. The answers and the changes they led to are under *Answers* at the end.

**Result:** 0 critical, 0 high, 2 medium, 4 low. Layout, accessibility (apart from the accepted teal), no-JS, 404s, sitemap/robots and the contact policy all pass.

---

## Part 1: Proposed fixes

### F1 (medium) Add Person structured data
Case studies point their JSON-LD `author` at `https://ericbdev.com/#person`, but no page defines that node, so the reference dangles.
- **Where:** `app/utils/seo.ts:13`, `app/routes/projects_.$slug/route.tsx:56`
- **Proposal:** emit a `Person` node on `/` and `/about` with `name`, `jobTitle` (headline) and `sameAs` (LinkedIn, GitHub). No email. See Q12 for optional fields.

### F2 (medium) Flag published numbers until confirmed
Several published figures have no recorded baseline or source (Q3–Q8). **Proposal:** no copy changes until you answer; then tighten or soften each one based on your answers.

### F3 (low) Fix the garbled "over … over" decision
`/projects/react-monolith`, Decisions #2 reads "Chose one domain per sub-app … **over** domain-agnostic components, following enterprise guidelines … **over** letting any library import any other".
- **Where:** `profile.json` → `projects[react-monolith].decisions[1].choice`
- **Proposal:** "Chose one domain per sub-app, each with its own feature, state, data and UI packages, following enterprise guidelines for multi-domain apps, over letting any library import any other."

### F4 (low) Smooth two Topic Model sentences
"Chose measuring live runs…" and "That's how LLM calls fell by 77%" read awkwardly. **Proposal:** a light rewrite in the same voice, sent back to you for approval.

### F5 (low) Larger link targets
The `/about` "Find me" links (about 20px tall), "Read the case studies" (24px) and the case-study "Projects" breadcrumb (20px) are below the WCAG 2.2 target-size guidance, while the footer icons are 44px. **Proposal:** give them padding to at least 24px without visual weight (outlines, no fills, per `DESIGN.md`).

### F6 (low) Home page has no H2
"Selected work" and "Experience and skills" are link cards with no heading. **Proposal:** add visually unchanged, non-bold H2s for screen-reader navigation.

### Not verified from here
- **External links:** LinkedIn, GitHub profile and thebrewmap.app were blocked or rate-limited by the cloud proxy. Worth a manual click-through.
- **Not run:** Lighthouse, a screen reader pass, and logo-flight keyboard behaviour.

---

## Part 2: Questions for you

### Role and scope

**Q1. Siteimprove vs MarketMuse.** Every role since 2019 is titled "— MarketMuse" under the employer Siteimprove. Were you at MarketMuse before an acquisition? Should the periods or employer line reflect that?

**Q2. Principal role scope (2024–present).** How many engineers, teams or products do your engineering standards and design proposals cover? Which scope can be public: org-wide, one product, or one department?

**Q3. "AI engineering standards … that other teams adopt", "how leadership measures AI adoption".** How many teams adopted them? Is this cleared to say publicly, or should it be softened?

### Numbers (before/after, who measured it, over what period)

**Q4. Service template "weeks → 1 day".** How many weeks before? How many services have used it since?

**Q5. "~$10k a month" authorization saving.** What was the previous spend, and is it monthly USD? Should the highlight card say "USD" like the bullet does?

**Q6. "50k users" off custom auth, "ending/eliminating" account-sharing abuse.** What share of users was that, and how was the abuse measured? The highlight says "ending" and the bullet says "eliminating". Which do you want, and is "eliminated" literally true?

**Q7. Topic Model "77% fewer LLM calls, same results".** Is the current self-measured wording what you want? Publishing the stack (spaCy, Bedrock, Terraform, FastAPI and queue workers on AWS) is your call as it's your IP; confirm that's intended.

**Q8. Pixel Union "themes generating hundreds of thousands of dollars in sales".** Were these your themes specifically, and over what period? Keep, soften, or drop?

### Depth and proof

**Q9. Three products into one, two direct reports (Lead Frontend, 2021–24).** Which products, and what changed for users or the business?

**Q10. Monolith migration outcome.** The case study describes structure only. Is there any number you can share, such as build or deploy time, release cadence or bundle size?

**Q11. Python BFF rebuild (2019–21).** "Led a team of Python engineers": what was the team size, and what reliability result was achieved?

**Q12. Testimonials and public proof.** Is there a manager, peer or client quote you may publish? Any talks, writing or a public PR, for example the unnamed Slate editor contribution?

### Housekeeping

**Q13. Dates.** Freelance, Pixel Union and Design Shopp have blank role periods. Add years or months? Is the 2018–2019 gap correct?

**Q14. Person data and profile fields.** Should the Person node include `worksFor`, `alumniOf` or location (Cornwall, Ontario)? Should a résumé download or status line go live (`resumeUrl` and `status` are unset)?

**Q15. Twitter/X link.** It's in `profile.json` but not surfaced by the site. Keep or remove?

**Q16. MFA/geo-IP bullet is `cv:false`.** It shows on the site but not on the CV, which goes against "the CV inherits from the site". Intentional?

**Q17. Service-template page.** It has no case study (`detail:false`). Do you want one, kept generic with no internals?

---

## Answers (2026-12-04)

| # | Answer | Change |
|---|---|---|
| Q1 | Joined MarketMuse in 2019; Siteimprove acquired it in 2024. | New `experience[].note`, shown under the company on the site and the CV. |
| Q2 | The standards and proposals cover my team; cross-org reach is still growing. | "…records my team aligns on before building." |
| Q3 | Soften it. Contributed to the company-wide defaults, and built and maintain a dashboard comparing inference providers' LLM usage against org-wide GitHub stats. | Principal bullet rewritten to say that. |
| Q4 | Weeks → 1 day is accurate. | Kept. |
| Q5 | It's USD a month. | Highlight reads "~$10k USD a month". |
| Q6 | "Ending" everywhere. | The bullet now says "ending". |
| Q7 | Keep the 77%, trim the stack: no Bedrock. | The `AWS Bedrock` tag is gone from Topic Model, and the first decision is reworded (F4). |
| Q8 | My themes. Keep. | Kept. |
| Q9 | Merged MarketMuse's Connect, Research and Heatmap apps into one, with a stateful, progressively loading frontend refactor. Managed 4 reports, 2 at a time. | Lead bullet names the apps; highlight: "managing two direct reports at a time". |
| Q10 | No numbers. | Kept structural. |
| Q11 | A technical and feature lead (the why and the what), not a people manager. | "Technical lead for a team of Python engineers… setting the why and what of each feature". |
| Q12 | None for now. | None. |
| Q13 | Leave the earlier role periods blank. | None. |
| Q14 | Location, worksFor and alumniOf can go public. | Person JSON-LD (F1) includes them, and the home hero shows "Cornwall, Ontario" (`status`). |
| Q15 | Show it on the site. | Already on /about and in the footer; the footer and Person `sameAs` now read it from the profile. |
| Q16 | Put the MFA bullet on the CV. | `cv:false` removed. |
| Q17 | Draft a case study: a generated template for Python on Lambda, with observability, tests and CI gates, and Terraform infra. Decisions: template over a setup guide, Lambda over containers. | New `/projects/service-template` (no mention of Cookiecutter) with a generic figure and OG image. **Check that it is vague enough** (AGENTS.md: "Keep the service template vague"). |
