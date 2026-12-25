# Tasks: Portfolio Site

**Input**: Design documents from `/specs/001-portfolio-structure/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/site.md, quickstart.md

**Tests**: Included, because the plan asks for content, browser and accessibility tests.

**Format**: `[ID] [P?] [Story] Description`. `[P]` tasks touch different files and can run together.

## Phase 1: Setup

- [x] T001 Create `package.json` and `.nvmrc` with the packages and commands from plan.md
- [x] T002 [P] Set the site address, add-ons and watched data files in `astro.config.mjs`
- [x] T003 [P] Add type settings in `tsconfig.json`, and test output to `.gitignore`

## Phase 2: Foundational (blocks every story)

- [x] T004 Define entry rules in `src/lib/schemas.mjs` from data-model.md: `Project.category`, `Project.cover`, `Project.endDate`, `Moment.category`, `Moment.photos`, `Moment.endDate`, `Post.type`, and the rules for all entries
- [x] T005 Connect the entry rules to `content/` in `src/content.config.ts`
- [x] T006 [P] Read and check `data/` in `src/lib/data.ts`
- [x] T007 [P] Add sorting, draft filtering, dates and addresses in `src/lib/entries.ts`
- [x] T008 [P] Add labels and screen-reader wording to `data/text.yaml`
- [x] T009 [P] Write colours, type, layout, cards and motion in `src/styles/`
- [x] T010 Build the page frame, menu, footer and day/night button in `src/layouts/Base.astro`
- [x] T011 [P] Build the sky in `src/components/Sky.astro`
- [x] T012 [P] Build responsive images in `src/components/Picture.astro`

## Phase 3: User Story 1 - Recruiter gets the picture quickly (P1)

**Goal**: Home explains who the owner is and leads to their best work, resume and contact links.

**Independent test**: Open Home with one published project and a resume file, and reach all three.

- [x] T013 [P] [US1] Build the pinned and normal project cards in `src/components/PinnedProject.astro` and `src/components/ProjectCard.astro`
- [x] T014 [P] [US1] Build the flipping hand of cards in `src/components/Hand.astro`
- [x] T015 [US1] Build Home in `src/pages/index.astro`
- [x] T016 [P] [US1] Build the page for unknown addresses in `src/pages/404.astro`

## Phase 4: User Story 2 - Owner adds content without touching code (P1)

**Goal**: A new folder is enough to publish, and mistakes are explained.

**Independent test**: Add an entry using only the content guide, then break it on purpose.

- [x] T017 [P] [US2] Write checker tests in `tests/content.test.mjs`
- [x] T018 [US2] Write the checker in `scripts/check-content.mjs`, following the messages in contracts/site.md
- [x] T019 [P] [US2] Add previewing, captions and labels to `content/README.md`

## Phase 5: User Story 3 - Visitor explores a project in depth (P2)

**Goal**: Each project has its own page and structure.

**Independent test**: Open two projects with different sections.

- [x] T020 [P] [US3] Build the list in `src/pages/projects/index.astro`
- [x] T021 [US3] Build the project page in `src/pages/projects/[id].astro`

## Phase 6: User Story 4 - Visitor gets to know the person (P2)

**Goal**: One filterable timeline, with a page for each moment.

**Independent test**: Use every filter and open a moment with several photos.

- [x] T022 [P] [US4] Build the timeline and filters in `src/pages/journey/index.astro`
- [x] T023 [US4] Build the moment page in `src/pages/journey/[id].astro`

## Phase 7: User Story 5 - Reader finds the owner's writing (P3)

**Goal**: Writing appears by itself with the first post.

**Independent test**: Build with no posts, then with one.

- [x] T024 [US5] Build the list and post pages in `src/pages/writing/[...slug].astro`

## Phase 8: Polish and checks

- [x] T025 [P] Generate test entries in `tests/make-site.mjs`
- [x] T026 [P] Test drafts, photo details, empty sections, page weight and 230 entries in `tests/build.test.mjs`
- [x] T027 [P] Test pages, keyboard use, reduced motion and accessibility in `tests/site.spec.ts` and `playwright.config.ts`
- [x] T028 [P] Add the site icon and shared preview image in `public/`
- [x] T029 Add publishing in `.github/workflows/deploy.yml`, off until the owner turns it on
- [ ] T030 Run every check in `specs/001-portfolio-structure/quickstart.md` that doesn't need the owner
- [ ] T031 Owner: replace mock content in `content/` and `data/site.yaml`, add `public/files/resume.pdf`, then turn on publishing

## Dependencies

- Setup, then Foundational, then the stories. Stories 3, 4 and 5 don't depend on each other.
- T015 uses T013 and T014. T020 uses T013. T026 and T027 use T025 and every page.

**Parallel example**: after Phase 2, T013, T014, T016, T017 and T022 can be built together.

**Strategy**: Phases 1 to 4 make a useful first version. Each later phase adds one complete section.
