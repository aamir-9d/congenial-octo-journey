# Making the site look designed, not generated, and read faster

**Status:** audit done 2026-12-04; nothing changed on the site. Waiting on four
owner decisions (end of file) before any phase starts.

## The problem

Outside feedback on the live site, from a reviewer who does not work in
marketing:

1. The UI looks AI-generated. Make the colour and theme feel natural, and add
   animation.
2. It is too wordy. A first-time visitor had to read many cards to understand
   the services. Visuals, diagrams or something interactive would help.

The audience is MMP specialists, and marketers who know marketing but not MMPs.
So every page needs a plain layer first, with the expert detail one click
down.

## How it was checked

Three skills suggested by the reviewer were run as **read-only audits**, each
by a separate reviewer, on the same evidence:

- **Pages:** the home page, `/services` and `/services/mobile-attribution-audit`
  from a local build.
- **Views:** light and dark themes at 1440 px, and a 390 px phone view.
- **Also read:** the source code, and NOTES.md.

The three skills:

| Skill | Source | Licence | What it judged |
| --- | --- | --- | --- |
| impeccable (critique, audit) | impeccable.style | — | Hierarchy, reading load, what to turn into visuals |
| unslop | heydamir/unslop | CC BY 4.0 | AI tells, and a design direction |
| Emil Kowalski's motion skills (animate, review-animations, find-animation-opportunities, animation-performance, remove-animations) | emilkowalski/skills | MIT | Every animation on the site, and where motion would explain the work |

The skills were installed as Claude Code plugins for the owner's user only.
Nothing was added to this repository and no npm package was installed.
unslop's optional Playwright scripts were not run.

Figures below come from the reviewers' approximate counts of the text inside
`<main>` on the local build. They are not Lighthouse or analytics numbers.

## What all three agree on

### 1. The approved Loop orbit is not on the site

`src/components/Loop.astro` (the orbit, commit 9041264) is not imported by any
page. The 27 November rebuild (1fd153c) replaced it on the home page with
`HomeLoop.astro`: four text rows, each beside a **generated photo** of a person
at a laptop at night.

All three reviewers rank those photos as the strongest "AI-made" signal on the
site.

### 2. The same template is used for every section

- **Page headers:** every page header has the same amber and blue blurred blobs
  plus a dot grid (`redesign.css:40-79`).
- **Section labels:** every section opens with a small uppercase mono label.
  There are 11 on the home page, and 72 uppercase rules in `src`.
- **Cards:** every list is a grid of equal icon cards ending in a "See the
  fixes →" link. The first card in each grid is highlighted in amber whether or
  not it is the most important.
- **Amber:** amber is used for links, labels, icons, the first card, badges and
  chart lines, all at once.

### 3. Some motion makes it look more generated, not less

- **Scroll fade:** a scroll-linked fade-up on about 60 blocks. It plays
  backwards when scrolling up.
- **Marquee:** the tools strip scrolls without end.
- **Phone carousels:** on phones, the card carousels move on by themselves every
  2.8 s (`swipe.ts:18`). That is faster than a card can be read.
- **Missing:** no button has a pressed state, and no diagram moves to explain
  anything.

### 4. The reading load comes from the structure

The same work is sliced four ways, with different names and nothing linking
them:

- 4 problems
- 5–6 services
- 4 Loop stations
- 10 bundles

On `/services`, the one section written in the buyer's own words, "Pick your
situation" (symptom → service), sits third, below about ten cards. It does not
appear on the home page at all.

The `/services` hero says "three places … and one place", then shows five
cards.

The bundle list is about a third of `/services`, in small monospace with
unexplained acronyms.

### What works and stays

- Every computed figure.
- The payback preview and calculator.
- The case-study and automation layouts.
- The light ground with dark sections.
- Amber as the single accent.
- The contrast and reduced-motion work.
- The wording of "Pick your situation".
- The ad-to-renewal chain on the audit page.

## Proposed phases

Each phase goes on a branch and is rendered in both themes, on desktop and
phone, before the owner sees it. Text stays real HTML throughout, because the
search and AI-answer plan depends on it. Content moves; it does not disappear.

**Phase 1: quick wins, small risk.** No change to the look.

- Phone carousels no longer advance by themselves.
- The tools strip is static. The wrapped layout already built for reduced
  motion becomes the default.
- The scroll fade-ups are removed.
- The hero headline no longer fades in, so the page's main load metric (LCP)
  is not held back.
- Buttons get a pressed state (scale 0.97, 160 ms). Hover effects only run on
  devices that can hover.
- Dead keyframes and the stray blur behind the phone menu are removed.
- "Pick your situation" moves to the top of `/services`.
- The nav and footer "Approach" links are made to point to the same place.

**Phase 2: one journey, used everywhere.**

- **Home "What I fix":** the six service cards become one ad → install → events
  → payment → renewal diagram. Each service is pinned to the step it fixes, and
  a short symptom picker sits under it.
- **The Loop:** the orbit comes back. Two proof rows follow it, showing the real
  data cards at full size instead of photos.
- **`/services`:**
  - The problem cards become one diagram of where the money leaks.
  - "Ways to work together" becomes a three-step path: free first look →
    audit → retainer.
  - The bundles become a coverage table, with acronyms written out.
- **Audit page:** the eight mistake cards become one table: mistake, symptom,
  fix.

**Phase 3: the look.**

- Remove the blurred blobs, the photo blobs and the card glows.
- Remove the uppercase labels above headings.
- Amber is reserved for the main button, the "verified" data line and one
  highlight mark on the figure that was wrong.
- Cut the text sizes from about 22 to about 8.
- Use mono for figures only.
- Use one corner-radius set and one button shape.

**Phase 4: motion that explains the work.**

- An amber signal runs once along the ad → renewal chain when it comes into
  view.
- The payback curve draws in, and the day-277 dot lands at the end.
- The "dashboard 11% vs verified 17%" bar climbs the hidden 6 points.
- FAQ answers open smoothly.

How it is built:

- CSS, plus one shared IntersectionObserver of under 1 KB. No library.
- Only transform, opacity and clip-path are animated.
- Nothing animates in the first screen.
- Each animation has a reduced-motion version.

## Rejected, with the reason

- **Hover lift or tilt on cards:** it is the most common template signal, and
  it happens on something seen tens of times per visit.
- **Numbers that count up:** a figure the visitor is reading should not move for
  effect.
- **An animated hero backdrop:** NOTES.md already rejected it on cost to the
  mobile speed score.
- **Page-to-page transitions:** they add a router script and delay to every
  click.
- **unslop's generated hero image:** generated imagery is already the biggest
  "AI-made" signal here, and it is a heavy image on phones. A diagram built in
  code is used instead.
- **A motion library (Motion, GSAP):** CSS covers everything planned, and no new
  packages is a standing rule.

## Clashes to settle

1. **Section order.** unslop says to keep section order. Fixing the reading load
   means merging and moving sections. The standing rule here is also
   "restructure means reorder". This is a redesign, and needs the owner's yes.
2. **Approved values.** unslop's 4 px spacing grid and 500-weight headings
   override values taken from the approved design boards. That may also trip
   `tests/tokens.test.ts`.
3. **Pastels.** unslop wants one bright element on quiet surroundings. The owner
   likes pastel cards. The proposal reconciles the two by giving each journey
   step its own pastel, so the colour carries meaning.
4. **No theme switch.** The site follows the visitor's system theme. Dark-mode
   visitors never see the light ground the owner prefers.

## Owner decisions needed

1. Go ahead with a **visual redesign**, not only a reorder.
2. **What replaces the generated photos:** the data cards at full size
   (proposed), or real founder photos.
3. **Which service is pinned to which journey step.** Proposed:
   - web-to-app at ad → install;
   - ATT and SKAN at install;
   - event plan at events;
   - subscription revenue at payment and renewal;
   - the audit across all steps;
   - AI reporting underneath.
4. **2–3 websites** whose look the owner likes, as anchors for phase 3.

## Not verified

- No Lighthouse run.
- The scroll-reveal scrub was not measured in a real browser.
- The light-theme "Needs review / Looks good" chips inside the dark card may fail
  contrast. That needs a computed check.
- `services-phone-3` showed a blank band below the footer, which could be a
  screenshot artefact.
