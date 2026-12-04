# One design system for the whole site, and a full audit against it

**Status:** audit done 2026-12-04 across all 40 pages, both themes, desktop and
phone. Nothing changed on the site. The design system (DESIGN.md) is not written
yet. It waits on the owner's choice of direction (end of file).

This plan replaces the page-by-page approach in
[design-unslop-2026-12-04-plan.md](design-unslop-2026-12-04-plan.md). That plan's
findings still stand; its phases now run *through* the system described here,
not page by page.

## The problem

The owner's concern, in his words: designing two pages and leaving the rest
"won't be in sync"; "we are changing the design over and over again. We need to
lock onto something."

The history supports it. NOTES.md records five visual overhauls in four months:

- the 21 August review pass;
- the 23 August Bento redesign;
- the November redesign;
- the 27 November homepage restructure;
- the 28 November light palette.

None of them was written down as a system the next change had to follow. So
each change added values instead of reusing them.

## How "locking" works on this site

A design system is four things. The site has the first and third in part; the
second and fourth are missing.

| Part | What it is | On this site today |
| --- | --- | --- |
| **Values (tokens)** | The only colours, text sizes, spacing, corners and shadows allowed | `src/styles/tokens.css` exists (198 variables). It is bypassed often: there are 100 raw `font-size` values and 48 raw corner radii in the code, and colours are hard-coded in 19 files. |
| **Rulebook (DESIGN.md)** | Which value is used for what, and what is never done. Anyone changing the site, human or AI, reads this first | **Missing.** NOTES.md is a history of changes, not a set of rules. |
| **Parts (components)** | Shared pieces that every page is built from | Partly there: Nav, Footer, PageHero, Cta and Breadcrumbs are shared by every page. But 15 pages carry their own `<style>` block, and those page-only styles are where the design drifts. |
| **Guard (tests)** | An automatic check that fails the build if someone steps outside the system | **Missing for design.** `tests/tokens.test.ts` checks some token values, but nothing stops a new raw size or colour. |

Once all four exist, a change is made in one place and reaches every page. If
anything breaks the rules, the test fails before it can ship.

### Why a change reaches every page

The 40 pages are built from 14 templates:

| Template | Pages it produces |
| --- | --- |
| `blog/[slug].astro` | all 18 blog posts |
| `services/[slug].astro` | all 5 service pages |
| `layouts/Prose.astro` | privacy, terms, MCP privacy, MCP terms, 3 setup guides |
| one file each | home, services, about, automation, blog index, case studies, FAQ, audit findings, calculator, products, 404 |

Nav, Footer, PageHero, Cta and Breadcrumbs appear on every page. In practice:

- Changing one of those parts changes all 40 pages.
- Changing the blog template changes all 18 posts at once.
- No blog post needs to be edited by hand. The posts are Markdown text; the
  template decides how they look.

## The audit: all 40 pages, light and dark, 1440 px and 390 px

**Method.** A local production build was opened in headless Chrome, driven
directly with no new packages. Each page was loaded four times (light and dark,
desktop and phone) and the computed styles of every visible element were
measured. Each page was also screenshotted, and one page per template was
reviewed by eye in both themes. Impeccable's own browser scanner needs
puppeteer, a new package, so it was not used; its code scanner was run over
`src`.

### Score (impeccable audit, 0–4 each)

| # | Dimension | Score | Key finding |
| --- | --- | --- | --- |
| 1 | Accessibility | 3 | Dark theme passes contrast on every page. Light theme fails in two places: home's "Needs review / Looks good" chips (2.1:1) and the code comments on one blog post (3.05:1). Phone touch targets are too small on the calculator and in the footer. |
| 2 | Performance | 3 | No horizontal scroll anywhere. Blur is used in two places only (the phone menu and the contact glow). Generated photos weigh down the home page. |
| 3 | Responsive | 3 | Every page works at 390 px. Some touch targets are under 44 px (listed below). |
| 4 | Theming | 2 | Both themes work and look like one family. But 43 different text sizes are in use across the site, including half-pixel sizes (10.5, 11.5, 12.5, 13.5, 14.5, 15.5 px). There are 18 corner radii, and up to 17 different shadows on one page. |
| 5 | Implementation integrity | 2 | The same template repeats on every page: blurred-blob hero, small uppercase label, heading with the paragraph to its right, card grid, amber CTA band. Up to 39 uppercase labels on one page (home). |
| | **Total** | **13/20** | **Acceptable: significant work needed** |

### Implementation integrity verdict: does not pass yet

The site is consistent *in its repetition*: every page shares the same chrome
and section pattern. It is not consistent *in its values*: 43 text sizes, 18
radii and 100 raw font sizes show that each change added its own numbers. So
the problem is not that pages look different from each other. The problem is
that the pages look alike because they share a template, not because they
follow rules. That is the "made by AI" look the reviewer saw.

### Findings by severity

**P1: fix before the next release**

- **[P1] Light-theme chips fail contrast.** Home page, the "Needs review" and
  "Looks good" chips inside the dark example card: 2.07:1 and 2.05:1 at 11 px.
  Needs 4.5:1. Accessibility. Use `/impeccable colorize` or fix the tokens.
- **[P1] Calculator controls are too small on phones.** Sliders are 19 px tall,
  the Weekly / Monthly / Annual switch is 21 px and the info buttons are
  22 × 22 px. PRODUCT.md requires 44 px. Responsive. `/impeccable adapt`.
- **[P1] No locked type scale.** 43 rendered sizes. `tokens.css` has 28 type
  tokens, and many of them are one-offs: `--t-h3`, `--t-h3-sm` and
  `--t-h3-station` are 23, 22 and 21 px; there are five mono sizes from 10.5 to
  12.5 px. Theming. `/impeccable typeset`.
- **[P1] No rulebook and no guard.** DESIGN.md is missing, and no test blocks a
  raw value. Every finding below will come back without these.
  `/impeccable document`, then a test (see Rollout step 2).

**P2: fix in the system pass**

- **[P2] Corner radii.** 18 values in use (3, 4, 5, 7, 8, 9, 10, 12, 14, 16,
  18, 20, 22, 24, 28 and 30 px, plus pill and circle). Tokens define 8 and 9 px
  as two separate steps. Reduce to three radii plus pill. `/impeccable polish`.
- **[P2] Shadows.** Home uses 14 distinct shadows and the calculator 17. Reduce
  to two elevations. `/impeccable quieter`.
- **[P2] Uppercase labels.** There is a mono uppercase label over almost every
  heading, up to 39 per page. This is the single most visible "template" signal.
  `/impeccable distill`.
- **[P2] Hero blobs on every page.** PageHero carries the same amber and blue
  blurred glow on all 40 pages, so heroes are indistinguishable from page to
  page. `/impeccable quieter`.
- **[P2] Hard-coded colours.** 100 colour literals outside `tokens.css`,
  including 29 in `redesign.css`, 19 in the blog template and 8 in terms.
  Theming. `/impeccable document` then `/impeccable polish`.
- **[P2] Mixed calls to action.** The nav says "Book a call". Page heroes say
  either "Book a call", "Get a free first look" or "See what the audit covers".
  The ways-to-work section makes "Free first look" the first step. The system
  should name one primary action. `/impeccable clarify`.
- **[P2] Phone touch targets in the footer.** The Privacy and Terms links are
  18 px tall and the logo link is 36 px, on all 40 pages. `/impeccable adapt`.

**P3: polish**

- **[P3] Code comments on one post.** The syntax colour on "Mastering JQL" is
  3.05:1 on the dark code block, in both themes.
- **[P3] Side accent border.** The blog template's callout uses a 3 px amber
  left border (detector rule "side-tab").

### What works and stays

- Both themes are complete. Dark passes contrast on every page; light fails only
  in the two places named above.
- No page scrolls sideways at 390 px. Every image has alt text. Every page has
  exactly one H1 and no skipped heading levels.
- Two typefaces only, used as PRODUCT.md says.
- Shared Nav, Footer, PageHero, Cta and Breadcrumbs: the rollout is fast because
  of these.
- Reading pages (blog, guides, legal) use a sensible column and a contents list.
- The calculator, the case studies and the audit-findings page carry real,
  defensible figures.

## Rollout: how every page changes, in order

Each step is one branch and one release. Each is rendered in both themes, at
desktop and phone, before the owner sees it, and the changed pages are re-sent
to Search Console, Bing and IndexNow afterwards. URLs, titles and H1s do not
change.

1. **Write the rulebook (DESIGN.md)** from the direction the owner picks. It
   contains:
   - one type scale of about 8 sizes;
   - one spacing scale;
   - three radii and a pill;
   - two shadows;
   - the colour roles in both themes, including what amber may be used for;
   - the components;
   - a "never" list.

   `tokens.css` is cut down to match.
2. **Add the guard.** A test in `tests/` fails if any file outside
   `tokens.css` uses a raw text size, colour or radius. From then on the design
   cannot drift silently. The test runs with `npm test` like the existing ones.
3. **Shared parts first:** Nav, Footer, PageHero, Cta, Breadcrumbs, buttons,
   cards. One release, and **all 40 pages change together**.
4. **The three multi-page templates:** the blog post (18 pages), the service
   page (5) and Prose (7). Three releases or one, and **30 pages change** with
   no post edited by hand.
5. **The 11 one-off pages**, home and /services first, with the journey diagram
   and picker from the proposal canvas. They are built only from parts that
   already exist in the system.
6. **Motion last**, written into DESIGN.md as rules, not added page by page.

After step 4 every page already follows the system. Step 5 improves content and
layout; it does not introduce new values.

## Will first-time visitors find it clearer?

This is expected, not measured. What supports it:

- The visitor would meet one picture of the work (the journey) instead of four
  lists of it.
- The picker uses the buyer's own words, and it moves up to the top.
- The same parts would mean the same thing on every page.

What would show it, after each release:

- **A 5-second test.** Before and after, show the home page for five seconds to
  3–5 people outside marketing and ask them what the site sells. The colleague
  who gave the feedback is one.
- **GA4 for the home page and /services:** scroll depth, clicks on the primary
  action, and form starts, each compared before and after. No figure will be
  reported until it has been read.

## Owner decisions needed

1. **Direction for the rulebook.** Either the proposal canvas look (journey
   diagram, quieter heroes, no uppercase labels, amber only for the main action
   and the verified figure), or keep today's look and only tidy its values.
2. **One primary action** for the whole site: "Get a free first look" or "Book
   a call".
3. The four decisions still open from the earlier plan:
   - the photos;
   - which service sits on which step;
   - 2–3 reference sites;
   - redesign or reorder (decision 1 answers this one).

## Not verified

- Lighthouse was not run.
- The impeccable browser scanner was not run (it needs puppeteer).
- On phones only the home page, /services, the calculator and four blog posts
  were screenshotted; all 40 were measured.
- Touch-target counts include some hidden 1 px links on the blog index, which
  are not real targets.
