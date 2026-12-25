# Implementation Plan: Portfolio Site

**Branch**: not created (the owner manages Git) | **Date**: 2026-12-25 | **Spec**: [spec.md](./spec.md)

**Status**: Approved by the owner on 2026-12-25 (checkpoint 3)

## Summary

Build the approved sky design as static pages with Astro. Pages are made from the folders in
`content/` and the files in `data/`, so adding an entry never means editing code. A push to `main`
checks the content, builds the site and publishes it to GitHub Pages. If a check fails, the live site
stays as it was. The comparison and test results are in [research.md](./research.md).

**Approved design**: the "Visual design" page of
[Portfolio wireframes](https://claude.ai/artifact/PWGrCjKxwYKPgxRDpnMhCi) (private to the owner).

## Technical Context

**Language/Version**: TypeScript 6 on Node.js 24

**Primary Dependencies**:

| Package | Problem it solves |
|---|---|
| `astro` | Builds pages, checks settings, shrinks images |
| `@astrojs/mdx` | Reads the `.mdx` entries |
| `@astrojs/sitemap` | Helps search engines find every page |
| `yaml` | Reads the files in `data/` |
| Two `@fontsource` packages | Serve the fonts from the site itself |

For development only: `@astrojs/check` and `typescript` find code mistakes, and `@playwright/test`
with `@axe-core/playwright` test pages and accessibility in a real browser.

**Storage**: Files in the repository. No database.

**Testing**: Content checker, type check, then browser and accessibility tests on the built site

**Target Platform**: Current Chrome, Edge, Firefox and Safari, on phone, tablet and desktop

**Project Type**: Static website

**Performance Goals**: "Good" Core Web Vitals: main content within 2.5 s, response to a tap within
200 ms, layout shift under 0.1

**Constraints**: At most 10 KB of compressed JavaScript and 20 KB of compressed CSS per page. Works
under a sub-folder address. All content is readable without JavaScript.

**Scale/Scope**: 8 page types, tested with 30 projects, 100 posts and 100 moments

## Constitution Check

*Checked before research and again after design. No unapproved exceptions.*

| Principle | Result | How the plan meets it |
|---|---|---|
| I. Expression, backed by evidence | Pass | `[Mock]` text can't be published. Skills are plain groups, with no percentages |
| II. Content outlives the design | Pass | Entries and data stay outside `src/`. New folders become pages by themselves |
| III. Calm base, deliberate personality | Pass | Signature moments are the dealt cards, the flip, and the sun and moon. Nothing delays content |
| IV. Readable, accessible, fast | Pass | Browser accessibility tests, a size limit per page, and a still version for reduced motion |
| V. Simple enough for one person | Pass | No server, CMS, UI library or animation library. Every package has a stated reason |
| Hosting and technology | Pass | Static files that can move hosts. Realistic options were compared |

The hidden Writing section is the exception already approved in the spec.

## Key Decisions

### Pages and addresses

The full list is in [contracts/site.md](./contracts/site.md). Each Journey moment gets its own page,
such as `/journey/2026-06-internship/`, so it can be shared (FR-015).

### Images

- The owner adds one normal image. The build makes smaller WebP versions for phone and desktop.
- Images reserve their space before loading, so the page doesn't jump.
- Square frames crop from the centre and never stretch.
- Location details are removed from the published site, but **not** from the original in the public
  repository. The guide's advice to clean photos first still matters.

### Motion

| Effect | Where | With reduced motion |
|---|---|---|
| Cards are dealt | Home, Journey, a moment | Cards are already in place |
| Card flip | Home | Changes sides at once |
| Shine on hover | Cards and project images | None |
| Sun and moon swap | Every page | Changes at once |

Nothing runs in a loop or follows the mouse.

### Day and night

The first visit follows the visitor's device setting. The button overrides it, and the choice is
remembered in that browser. It's applied before the page is drawn, so there is no flash.

### Words

Interface wording comes from `data/text.yaml`. The build adds one group to that file: readable names
for categories and post types, such as "AI / ML" for `ai-ml`.

### Later features

- **Capstone demo**: it can be added to one page without slowing the others. Audio and models are
  hosted elsewhere.
- **Vietnamese**: `text.yaml` gets a second version, and pages get a `/vi/` address.

## Project Structure

### Documentation (this feature)

```text
specs/001-portfolio-structure/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/site.md
├── checklists/requirements.md
└── tasks.md                 # made next, by /speckit-tasks
```

### Source Code (repository root)

```text
content/                     # the owner's entries (exists)
data/                        # the owner's settings and words (exists)
public/files/resume.pdf      # added by the owner
src/
├── content.config.ts        # the settings each entry must have
├── lib/                     # sorting, drafts, dates, addresses, reading data/
├── layouts/Base.astro       # head, menu, footer
├── components/              # sky, cards, picture, project card, filters
├── pages/                   # one file per page type
└── styles/                  # colours, type, layout, motion
scripts/check-content.mjs    # runs before every build
tests/                       # content checker and browser tests
.github/workflows/deploy.yml # checks, builds and publishes
astro.config.mjs
package.json
```

**Structure Decision**: One Astro project at the repository root. `content/` and `data/` stay where
they are, so the owner's guide keeps working.

## Build Order

1. Project setup, content rules and the checker
2. Shared parts: colours, fonts, sky, menu, footer, day and night
3. Home, Projects and the project page
4. Journey and moments
5. Writing, page not found, link previews
6. Tests, then the pre-launch review
7. Publishing, once real content is ready

## Risks

| Risk | What we do |
|---|---|
| Only mock drafts exist, so the live site would be empty | Build with drafts visible locally. Publish after real content is added |
| Astro releases major versions often | Pin versions and update on purpose |
| Many large photos make the repository heavy | Keep the guide's 500 KB advice. The checker warns above it |
| A project-style GitHub Pages address breaks links | All links go through one helper, and tests run under that address |

## Complexity Tracking

No violations to justify.
